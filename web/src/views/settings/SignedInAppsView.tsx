import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import useSWR from "swr";
import axios from "axios";
import { toast } from "sonner";
import type { AppSession } from "@frigate/contracts";
import ActivityIndicator from "@/components/indicators/activity-indicator";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import Heading from "@/components/ui/heading";
import { SettingsGroupCard } from "@/components/card/SettingsGroupCard";
import { use24HourTime } from "@/hooks/use-date-utils";
import { FrigateConfig } from "@/types/frigateConfig";
import { formatUnixTimestampToDateTime } from "@/utils/dateUtil";
import type { SettingsPageProps } from "@/views/settings/SingleSectionPage";

/** Apps signed in to the current user's account, such as the mobile app. */
export default function SignedInAppsView(_props: SettingsPageProps) {
  const { t } = useTranslation(["views/settings", "common"]);
  const { data: config } = useSWR<FrigateConfig>("config");
  const {
    data: sessions,
    error: loadError,
    isValidating,
    mutate,
  } = useSWR<AppSession[]>("auth/sessions");
  const [pendingSignOut, setPendingSignOut] = useState<AppSession | null>(null);
  const [busy, setBusy] = useState(false);
  const is24Hour = use24HourTime(config);

  useEffect(() => {
    document.title = t("documentTitle.signedInApps");
  }, [t]);

  const formatTime = useCallback(
    (timestamp: number) =>
      formatUnixTimestampToDateTime(timestamp, {
        timezone: config?.ui.timezone,
        date_format: t(
          is24Hour
            ? "time.formattedTimestampMonthDayYearHourMinute.24hour"
            : "time.formattedTimestampMonthDayYearHourMinute.12hour",
          { ns: "common" },
        ),
      }),
    [config?.ui.timezone, is24Hour, t],
  );

  const signOut = useCallback(
    async (session: AppSession) => {
      setBusy(true);
      try {
        await axios.delete(`auth/sessions/${session.id}`);
        toast.success(
          t("signedInApps.toast.signedOut", { name: session.name }),
          { position: "top-center" },
        );
      } catch {
        toast.error(t("signedInApps.toast.error"), { position: "top-center" });
      } finally {
        setBusy(false);
        setPendingSignOut(null);
        await mutate();
      }
    },
    [mutate, t],
  );

  if (!sessions && loadError) {
    return (
      <div className="flex size-full flex-col items-start gap-3 pt-2">
        <p className="text-sm text-danger" role="alert">
          {t("signedInApps.loadError")}
        </p>
        <Button
          size="sm"
          variant="outline"
          disabled={isValidating}
          onClick={() => mutate()}
        >
          {t("button.retry", { ns: "common" })}
        </Button>
      </div>
    );
  }

  if (!sessions || !config) {
    return <ActivityIndicator />;
  }

  return (
    <div className="flex size-full flex-col md:pr-2">
      <div className="w-full max-w-5xl space-y-6 pt-2">
        <div className="flex flex-col gap-0">
          <Heading as="h4" className="mb-2">
            {t("signedInApps.title")}
          </Heading>
          <p className="text-sm text-muted-foreground">
            {t("signedInApps.description")}
          </p>
        </div>

        {!config.auth.enabled && (
          <p className="text-sm text-muted-foreground">
            {t("signedInApps.authDisabled")}
          </p>
        )}

        <SettingsGroupCard title={t("signedInApps.listTitle")}>
          {sessions.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {t("signedInApps.empty")}
            </p>
          ) : (
            <ul
              className="divide-y divide-border/60"
              aria-label={t("signedInApps.listTitle")}
            >
              {sessions.map((session) => (
                <li
                  key={session.id}
                  className="flex flex-col gap-3 py-3 first:pt-0 last:pb-0 md:flex-row md:items-center md:justify-between"
                >
                  <div className="space-y-1">
                    <div className="text-sm font-medium">{session.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {t("signedInApps.signedIn", {
                        time: formatTime(session.created_at),
                      })}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {t("signedInApps.lastUsed", {
                        time: formatTime(session.last_used_at),
                      })}
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="self-start md:self-center"
                    disabled={busy}
                    aria-label={t("signedInApps.signOutApp", {
                      name: session.name,
                    })}
                    onClick={() => setPendingSignOut(session)}
                  >
                    {t("signedInApps.signOut")}
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </SettingsGroupCard>
      </div>

      <AlertDialog
        open={pendingSignOut !== null}
        onOpenChange={(open) => {
          if (!open) {
            setPendingSignOut(null);
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t("signedInApps.confirm.title", {
                name: pendingSignOut?.name,
              })}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("signedInApps.confirm.desc")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>
              {t("button.cancel", { ns: "common" })}
            </AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-white hover:bg-destructive/90"
              disabled={busy}
              onClick={() => pendingSignOut && signOut(pendingSignOut)}
            >
              {t("signedInApps.signOut")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
