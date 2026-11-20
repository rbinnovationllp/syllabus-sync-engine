# AI-only product refocus inventory — 6 November 2026

Backup verified readable and left untouched. No schema/data deletion or deployment is part of this change.

## Deprecated UI
- academic-execution
- assignments
- curriculum.$yearId.propose
- curriculum.$yearId.reschedule
- curriculum.proposals
- results.$yearId
- v2.assessments
- v2.content-studio
- v2.copilot
- v2.digital-twin
- v2.parent-hub
- v2.principal
- v2.student-intelligence
- v2.teacher-intelligence
- curriculum-mapping
- old onboarding
- regular-year dashboard
- AI Leadership Suite marketing

## Server boundaries
Every listed handler now rejects before database/provider work:
- academic-execution: getAcademicExecutionDashboard
- academic-execution: getTeacherExecutionWorkspace
- academic-execution: recordTeachingProgress
- ai-generation: generateAnnualCalendar
- ai-generation: generateSubjectCurriculum
- ai-generation: getYearArtifacts
- ai-generation: listAiRunsForYear
- ai-generation: recalculateSchedule
- assignments: assignTeacher
- assignments: revokeAssignment
- curriculum-mapping: approveCurriculumMappingRun
- curriculum-mapping: generateCurriculumMapping
- curriculum-mapping: getCurriculumMappingWorkspace
- curriculum-mapping: submitUniqueChapterInformation
- curriculum-versions: getCurriculumVersion
- curriculum-versions: listCurriculumVersions
- curriculum-versions: listRecycleBin
- curriculum-versions: restoreCurriculumVersion
- curriculum-versions: restoreSubjectCurriculum
- curriculum-versions: softDeleteSubjectCurriculum
- disruptions: dismissDisruption
- disruptions: listDisruptions
- disruptions: reportDisruption
- exports: exportYearDocx
- exports: exportYearPdf
- onboarding: getYearResults
- onboarding: listMyAcademicYears
- onboarding: submitOnboarding
- proposal: acknowledgeAndProceed
- proposal: getProposal
- proposal: listMyProposals
- proposal: listProposalsForReview
- proposal: openProposalDraft
- proposal: rejectProposalPostHoc
- proposal: saveProposalDraft
- proposal: submitProposalForReview
- teaching-assistant: allocateTeachingCredits
- teaching-assistant: bookmarkTeachingSuggestion
- teaching-assistant: generateDailyTeachingHelp
- teaching-assistant: generateTeachingSuggestion
- teaching-assistant: getDailyTeachingAssistantPlan
- teaching-assistant: getTeachingAssistantWorkspace
- teaching-assistant: reuseTeachingLibraryItem
- v2.phase2: generateParentCommunication
- v2.phase2: getStudentLearningIntelligence
- v2.phase2: getTeacherPerformanceIntelligence
- v2.phase2: simulateAcademicScenario
- v2: generateV2Draft
- v2: getV2PrincipalDashboard
- v2: listV2Outputs
- v2: saveV2Output

## Historical data retained
academic_years, grade_subjects, textbooks_input, holidays, vacation_breaks, events, exam_windows, training_days, capacity_results, annual_calendars, subject_curricula, curriculum_versions, teacher_assignments, teaching_progress_logs, curriculum proposals/disruptions, V2 outputs/simulations and old teaching-credit ledgers. Migration/seed history remains unchanged for rollback.

## Retained shared/core features
AI Education Premium class subscriptions, annual AI curricula, weekly AI lessons and teacher assignments; English/Hindi generation; school organizations/members, auth/roles, payments/webhooks, receipts, credits, storage, CRM/support, referrals, security and audit. No unsupported student login/progress/certificate feature is advertised.

## Tests/documentation
Existing provider, pricing, registry, governance and two-skill tests remain. Legacy calculation code and tests are compatibility artifacts, not enabled product features. Current positioning replaces old marketing; historical audit/phase reports remain evidence, not current feature documentation.
