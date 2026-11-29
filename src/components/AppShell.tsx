import { Link, useNavigate } from "@tanstack/react-router";
import { ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Brain,
  LogOut,
  CreditCard,
  Shield,
  Users,
  Briefcase,
  Building2,
  ClipboardCheck,
  Landmark,
  LightbulbIcon,
  BookOpenCheck,
  GraduationCap,
  Menu,
} from "lucide-react";
import { getMyAdminStatus } from "@/lib/admin.functions";
import { NotificationBell } from "@/components/NotificationBell";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function AppShell({ children, title }: { children: ReactNode; title?: string }) {
  const navigate = useNavigate();
  const statusFn = useServerFn(getMyAdminStatus);
  const { data: status } = useQuery({
    queryKey: ["admin-status"],
    queryFn: () => statusFn(),
    staleTime: 60_000,
  });

  async function handleSignOut() {
    await supabase.auth.signOut();
    navigate({ to: "/auth", search: { invite: undefined, redirect: undefined }, replace: true });
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 z-10 bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-screen-2xl items-center gap-2 px-4 sm:px-6">
          <Link
            to="/dashboard"
            className="shrink-0 text-sm font-semibold tracking-tight sm:text-base"
          >
            Syllabus Synk
          </Link>
          <div className="ml-auto hidden min-w-0 items-center gap-3 overflow-x-auto lg:flex">
            {title && (
              <span className="text-sm text-muted-foreground hidden sm:inline">{title}</span>
            )}

            <Button asChild variant="ghost" size="sm">
              <Link to="/ai-education-premium">
                <GraduationCap className="h-4 w-4 mr-1" /> AI Classes
              </Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link to="/ai-programme">
                <BookOpenCheck className="h-4 w-4 mr-1" /> Programme
              </Link>
            </Button>

            <Button asChild variant="ghost" size="sm">
              <Link to="/school-governance">
                <Landmark className="h-4 w-4 mr-1" /> Governance
              </Link>
            </Button>
            {status?.isAdmin && (
              <Button asChild variant="ghost" size="sm">
                <Link to="/admin">
                  <Shield className="h-4 w-4 mr-1" /> Admin
                </Link>
              </Button>
            )}
            {status?.isSuperAdmin && (
              <Button asChild variant="ghost" size="sm">
                <Link to="/company-crm">
                  <Briefcase className="h-4 w-4 mr-1" /> Company CRM
                </Link>
              </Button>
            )}
            <Button asChild variant="ghost" size="sm">
              <Link to="/seats">
                <Users className="h-4 w-4 mr-1" /> Seats
              </Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link to="/pricing">
                <CreditCard className="h-4 w-4 mr-1" /> Plans
              </Link>
            </Button>
            <NotificationBell />
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-1" /> Sign out
            </Button>
          </div>
          <div className="ml-auto flex items-center gap-1 lg:hidden">
            <Button asChild variant="ghost" size="sm">
              <Link to="/ai-education-premium" aria-label="AI Classes">
                <GraduationCap className="h-4 w-4 sm:mr-1" />{" "}
                <span className="hidden sm:inline">AI Classes</span>
              </Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link to="/ai-programme" aria-label="Programme">
                <BookOpenCheck className="h-4 w-4 sm:mr-1" />{" "}
                <span className="hidden sm:inline">Programme</span>
              </Link>
            </Button>
            <NotificationBell />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="More navigation options">
                  <Menu className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52">
                <DropdownMenuItem asChild>
                  <Link to="/school-governance">
                    <Landmark /> Governance
                  </Link>
                </DropdownMenuItem>
                {status?.isAdmin && (
                  <DropdownMenuItem asChild>
                    <Link to="/admin">
                      <Shield /> Admin
                    </Link>
                  </DropdownMenuItem>
                )}
                {status?.isSuperAdmin && (
                  <DropdownMenuItem asChild>
                    <Link to="/company-crm">
                      <Briefcase /> Company CRM
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem asChild>
                  <Link to="/seats">
                    <Users /> Seats
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/pricing">
                    <CreditCard /> Plans
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={handleSignOut}>
                  <LogOut /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-screen-2xl px-4 py-6 pb-24 sm:px-6 sm:pb-6">
        {children}
      </main>
    </div>
  );
}
