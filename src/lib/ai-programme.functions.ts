import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { curriculumForGrade } from "@/lib/ai-curriculum-registry";
import { generateAiTimetable } from "@/lib/ai-schedule-feasibility";

const grades = z
  .array(z.enum(["3", "4", "5", "6", "7", "8", "9", "10", "11", "12"]))
  .min(1)
  .max(10);
const adminRoles = new Set(["admin", "owner", "super_admin"]);
const readinessKeys = [
  "leadership_owner",
  "teacher_capacity",
  "devices_or_low_connectivity",
  "safeguarding",
  "curriculum_review",
  "family_communication",
] as const;
const trainingKeys = [
  "ai_safety",
  "classroom_delivery",
  "assessment_evidence",
  "tool_supervision",
] as const;

// The Start middleware context is untyped; keep this narrow until shared context typing exists.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function membership(context: any, adminOnly = false) {
  const result = await context.supabase
    .from("org_members")
    .select("org_id,role")
    .eq("user_id", context.userId)
    .limit(1)
    .maybeSingle();
  if (result.error || !result.data) throw new Error("Join a school before using AI Classes.");
  if (adminOnly && !adminRoles.has(result.data.role))
    throw new Error("School administrator access is required.");
  return { orgId: result.data.org_id as string, role: result.data.role as string };
}

export const getAiProgrammeWorkspace = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { orgId, role } = await membership(context);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- additive tables await generated Supabase types.
    const db: any = context.supabase;
    const [profile, readiness, consents, tools, training, delivery, portfolios, sessions, schedules] = await Promise.all(
      [
        db.from("ai_programme_profiles").select("*").eq("org_id", orgId).maybeSingle(),
        db.from("ai_programme_readiness_checks").select("*").eq("org_id", orgId).order("item_key"),
        db.from("ai_programme_consents").select("*").eq("org_id", orgId).order("consent_type"),
        db.from("ai_tool_safety_reviews").select("*").eq("org_id", orgId).order("tool_name"),
        db.from("ai_teacher_training_records").select("*").eq("org_id", orgId).order("module_key"),
        db
          .from("ai_classroom_delivery_evidence")
          .select("*")
          .eq("org_id", orgId)
          .order("delivered_on", { ascending: false })
          .limit(100),
        db
          .from("ai_student_portfolios")
          .select(
            "id,grade,title,student_reference,created_at,ai_student_assessments(rubric_level,assessed_at)",
          )
          .eq("org_id", orgId)
          .order("created_at", { ascending: false })
          .limit(100),
        db.from("ai_school_sessions").select("*").eq("org_id", orgId).order("starts_on", { ascending: false }),
        db
          .from("ai_class_schedule_configs")
          .select("*, ai_timetable_periods(*)")
          .eq("org_id", orgId)
          .order("grade"),
      ],
    );
    if (
      [profile, readiness, consents, tools, training, delivery, portfolios, sessions, schedules].some(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Supabase query result type is absent for additive tables.
        (r: any) => r.error,
      )
    ) {
      console.info("[ai-programme]", JSON.stringify({ event: "workspace_unavailable" }));
      throw new Error("AI Programme workspace is temporarily unavailable. Please try again later.");
    }
    return {
      canManage: adminRoles.has(role),
      profile: profile.data,
      readiness: readiness.data ?? [],
      consents: consents.data ?? [],
      tools: tools.data ?? [],
      training: training.data ?? [],
      delivery: delivery.data ?? [],
      portfolios: portfolios.data ?? [],
      sessions: sessions.data ?? [],
      schedules: schedules.data ?? [],
    };
  });

export const saveAiSchoolSession = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((input: unknown) =>
    z
      .object({
        sessionId: z.string().uuid().optional(),
        name: z.string().trim().min(2).max(100),
        startsOn: z.string().date(),
        endsOn: z.string().date(),
      })
      .refine((value) => value.endsOn >= value.startsOn, "The session must end after it starts.")
      .parse(input),
  )
  .handler(async ({ data, context }) => {
    const { orgId } = await membership(context, true);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- additive tables await generated Supabase types.
    const db: any = context.supabase;
    const values = {
      org_id: orgId,
      name: data.name,
      starts_on: data.startsOn,
      ends_on: data.endsOn,
      updated_at: new Date().toISOString(),
    };
    const request = data.sessionId
      ? db.from("ai_school_sessions").update(values).eq("id", data.sessionId).eq("org_id", orgId).select("id").single()
      : db.from("ai_school_sessions").insert({ ...values, created_by: context.userId }).select("id").single();
    const result = await request;
    if (result.error || !result.data) throw new Error("School session could not be saved.");
    return { sessionId: result.data.id as string };
  });

export const saveAiTimetable = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((input: unknown) =>
    z
      .object({
        sessionId: z.string().uuid(),
        grade: z.enum(["3", "4", "5", "6", "7", "8", "9", "10", "11", "12"]),
        sectionName: z.string().trim().max(80).default(""),
        periodsPerWeek: z.number().int().min(1).max(10),
        periodMinutes: z.number().int().min(15).max(180),
        teachingWeekdays: z.array(z.number().int().min(0).max(6)).min(1).max(7),
        unavailableDates: z.array(z.string().date()).max(370),
        contingencyPercent: z.number().int().min(0).max(40),
      })
      .parse(input),
  )
  .handler(async ({ data, context }) => {
    const { orgId } = await membership(context, true);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- additive tables await generated Supabase types.
    const db: any = context.supabase;
    const session = await db
      .from("ai_school_sessions")
      .select("id,starts_on,ends_on")
      .eq("id", data.sessionId)
      .eq("org_id", orgId)
      .maybeSingle();
    if (session.error || !session.data) throw new Error("The selected school session is unavailable.");
    const curriculum = curriculumForGrade(data.grade);
    if (!curriculum) throw new Error("AI curriculum is unavailable for the selected class.");
    const generated = generateAiTimetable(curriculum, {
      sessionStart: session.data.starts_on,
      sessionEnd: session.data.ends_on,
      teachingWeekdays: [...new Set(data.teachingWeekdays)],
      periodsPerWeek: data.periodsPerWeek,
      periodMinutes: data.periodMinutes,
      unavailableDates: [...new Set(data.unavailableDates)],
      contingencyPercent: data.contingencyPercent,
    });
    const result = await db.rpc("save_ai_timetable", {
      p_session_id: data.sessionId,
      p_grade: Number(data.grade),
      p_section_name: data.sectionName,
      p_periods_per_week: data.periodsPerWeek,
      p_period_minutes: data.periodMinutes,
      p_teaching_weekdays: [...new Set(data.teachingWeekdays)],
      p_unavailable_dates: [...new Set(data.unavailableDates)],
      p_contingency_percent: data.contingencyPercent,
      p_required_periods: generated.feasibility.requiredPeriods,
      p_available_periods: generated.feasibility.availablePeriods,
      p_curriculum_version: "2026-27-draft-1",
      p_periods: generated.periods.map((period) => ({
        lesson_number: period.lessonNumber,
        chapter_number: period.chapterNumber,
        lesson_kind: period.kind,
        scheduled_on: period.scheduledOn,
        status: period.status,
      })),
    });
    if (result.error) {
      console.info("[ai-programme]", JSON.stringify({ event: "timetable_save_failed", category: "database" }));
      throw new Error("Timetable could not be saved. Your previously saved timetable is unchanged.");
    }
    return { scheduleConfigId: result.data as string, feasibility: generated.feasibility };
  });

export const saveAiProgrammeProfile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((input: unknown) =>
    z
      .object({
        country: z.string().trim().min(2).max(80),
        board: z.string().trim().min(2).max(100),
        languageCode: z.enum(["en", "hi"]),
        activeGrades: grades,
        deliveryModel: z.enum(["teacher_led", "blended", "low_connectivity"]),
        calendarContext: z.string().trim().max(2000),
      })
      .parse(input),
  )
  .handler(async ({ data, context }) => {
    const { orgId } = await membership(context, true);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- additive tables await generated Supabase types.
    const db: any = context.supabase;
    const school = await db.from("schools").select("id").eq("org_id", orgId).limit(1).maybeSingle();
    if (school.error) throw new Error("Programme setup could not be saved.");
    const result = await db.from("ai_programme_profiles").upsert(
      {
        org_id: orgId,
        school_id: school.data?.id ?? null,
        country: data.country,
        board: data.board,
        language_code: data.languageCode,
        active_grades: data.activeGrades,
        delivery_model: data.deliveryModel,
        calendar_context: data.calendarContext,
        updated_by: context.userId,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "org_id" },
    );
    if (result.error) throw new Error("Programme setup could not be saved.");
    return { ok: true };
  });

export const saveAiReadinessCheck = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((input: unknown) =>
    z
      .object({
        itemKey: z.enum(readinessKeys),
        status: z.enum(["not_started", "in_progress", "complete"]),
        notes: z.string().trim().max(1000),
      })
      .parse(input),
  )
  .handler(async ({ data, context }) => {
    const { orgId } = await membership(context, true);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- additive tables await generated Supabase types.
    const r = await (context.supabase as any).from("ai_programme_readiness_checks").upsert(
      {
        org_id: orgId,
        item_key: data.itemKey,
        status: data.status,
        notes: data.notes,
        updated_by: context.userId,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "org_id,item_key" },
    );
    if (r.error) throw new Error("Readiness record could not be saved.");
    return { ok: true };
  });

export const saveAiConsent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((input: unknown) =>
    z
      .object({
        consentType: z.enum(["school_policy", "family_communication", "tool_data_review"]),
        status: z.enum(["not_started", "pending", "confirmed"]),
        evidenceReference: z.string().trim().max(1000),
      })
      .parse(input),
  )
  .handler(async ({ data, context }) => {
    const { orgId } = await membership(context, true);
    const confirmed = data.status === "confirmed";
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- additive tables await generated Supabase types.
    const r = await (context.supabase as any).from("ai_programme_consents").upsert(
      {
        org_id: orgId,
        consent_type: data.consentType,
        status: data.status,
        evidence_reference: data.evidenceReference,
        confirmed_by: confirmed ? context.userId : null,
        confirmed_at: confirmed ? new Date().toISOString() : null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "org_id,consent_type" },
    );
    if (r.error) throw new Error("Consent record could not be saved.");
    return { ok: true };
  });

export const saveAiToolSafetyReview = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((input: unknown) =>
    z
      .object({
        toolName: z.string().trim().min(2).max(160),
        intendedUse: z.string().trim().min(5).max(1000),
        minimumGrade: z.number().int().min(3).max(12),
        dataPolicy: z.enum(["no_student_data", "teacher_managed", "school_review_required"]),
        supervisionNotes: z.string().trim().min(5).max(1500),
        status: z.enum(["pending", "approved", "blocked"]),
      })
      .parse(input),
  )
  .handler(async ({ data, context }) => {
    const { orgId } = await membership(context, true);
    const reviewed = data.status !== "pending";
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- additive tables await generated Supabase types.
    const r = await (context.supabase as any).from("ai_tool_safety_reviews").upsert(
      {
        org_id: orgId,
        tool_name: data.toolName,
        intended_use: data.intendedUse,
        minimum_grade: data.minimumGrade,
        data_policy: data.dataPolicy,
        supervision_notes: data.supervisionNotes,
        status: data.status,
        reviewed_by: reviewed ? context.userId : null,
        reviewed_at: reviewed ? new Date().toISOString() : null,
      },
      { onConflict: "org_id,tool_name" },
    );
    if (r.error) throw new Error("Tool safety review could not be saved.");
    return { ok: true };
  });

export const saveAiTrainingRecord = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((input: unknown) =>
    z
      .object({
        moduleKey: z.enum(trainingKeys),
        status: z.enum(["not_started", "in_progress", "complete"]),
        practiceEvidence: z.string().trim().max(1500),
      })
      .parse(input),
  )
  .handler(async ({ data, context }) => {
    const { orgId } = await membership(context);
    const complete = data.status === "complete";
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- additive tables await generated Supabase types.
    const r = await (context.supabase as any).from("ai_teacher_training_records").upsert(
      {
        org_id: orgId,
        user_id: context.userId,
        module_key: data.moduleKey,
        status: data.status,
        practice_evidence: data.practiceEvidence,
        completed_at: complete ? new Date().toISOString() : null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "org_id,user_id,module_key" },
    );
    if (r.error) throw new Error("Training record could not be saved.");
    return { ok: true };
  });

export const recordAiDeliveryEvidence = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((input: unknown) =>
    z
      .object({
        grade: z.enum(["3", "4", "5", "6", "7", "8", "9", "10", "11", "12"]),
        deliveredOn: z.string().date(),
        activitySummary: z.string().trim().min(5).max(2000),
        learnerCount: z.number().int().min(0).max(10000).optional(),
        safetyNote: z.string().trim().max(1000),
      })
      .parse(input),
  )
  .handler(async ({ data, context }) => {
    const { orgId } = await membership(context);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- additive tables await generated Supabase types.
    const r = await (context.supabase as any).from("ai_classroom_delivery_evidence").insert({
      org_id: orgId,
      grade: data.grade,
      delivered_on: data.deliveredOn,
      activity_summary: data.activitySummary,
      learner_count: data.learnerCount ?? null,
      safety_note: data.safetyNote,
      recorded_by: context.userId,
    });
    if (r.error) throw new Error("Classroom evidence could not be saved.");
    return { ok: true };
  });

export const recordAiPortfolioAssessment = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((input: unknown) =>
    z
      .object({
        studentReference: z.string().trim().min(1).max(120),
        grade: z.enum(["3", "4", "5", "6", "7", "8", "9", "10", "11", "12"]),
        title: z.string().trim().min(2).max(200),
        evidenceSummary: z.string().trim().min(5).max(3000),
        rubricLevel: z.enum(["emerging", "developing", "secure", "extending"]),
        teacherObservation: z.string().trim().min(5).max(3000),
      })
      .parse(input),
  )
  .handler(async ({ data, context }) => {
    const { orgId } = await membership(context);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- additive tables await generated Supabase types.
    const db: any = context.supabase;
    const portfolio = await db
      .from("ai_student_portfolios")
      .insert({
        org_id: orgId,
        student_reference: data.studentReference,
        grade: data.grade,
        title: data.title,
        evidence_summary: data.evidenceSummary,
        recorded_by: context.userId,
      })
      .select("id")
      .single();
    if (portfolio.error || !portfolio.data)
      throw new Error("Portfolio evidence could not be saved.");
    const assessment = await db.from("ai_student_assessments").insert({
      org_id: orgId,
      portfolio_id: portfolio.data.id,
      rubric_level: data.rubricLevel,
      teacher_observation: data.teacherObservation,
      assessed_by: context.userId,
    });
    if (assessment.error) throw new Error("Assessment could not be saved.");
    return { ok: true };
  });
