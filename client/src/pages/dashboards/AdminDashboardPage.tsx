import { useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Activity,
  AlertTriangle,
  Briefcase,
  Building2,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { TableWrapper } from '@/components/ui/DataDisplay';
import { useAppData } from '@/contexts/AppDataContext';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';

type AdminTab = 'overview' | 'companies' | 'moderation' | 'users';

const DEMO_AI_TELEMETRY = [
  { day: 'Mon', requests: 18 },
  { day: 'Tue', requests: 26 },
  { day: 'Wed', requests: 31 },
  { day: 'Thu', requests: 24 },
  { day: 'Fri', requests: 38 },
  { day: 'Sat', requests: 21 },
];

export function AdminDashboardPage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { showToast } = useToast();
  const {
    jobs,
    companies,
    reports,
    auditLogs,
    platformUsers,
    updateCompanyVerification,
    moderateJobStatus,
    updateReportStatus,
    togglePlatformUserStatus,
  } = useAppData();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const actorName = user?.name ?? 'Platform Admin';
  const pendingCompaniesCount = companies.filter(
    (c) => c.verificationStatus !== 'Verified'
  ).length;
  const openReportsCount = reports.filter((r) => r.status === 'Open').length;

  return (
    <DashboardLayout title={t('admin.title')} subtitle={t('admin.subtitle')}>
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['overview', t('admin.tabOverview')],
            ['companies', `${t('admin.tabCompanies')} (${companies.length})`],
            ['moderation', `${t('admin.tabModeration')} (${openReportsCount})`],
            ['users', t('admin.tabUsers')],
          ] as [AdminTab, string][]
        ).map(([key, label]) => (
          <Button
            key={key}
            variant={activeTab === key ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setActiveTab(key)}
          >
            {label}
          </Button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="space-y-1 p-5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>{t('admin.totalUsers')}</span>
                  <Users className="h-4 w-4 text-[#2563EB]" />
                </div>
                <p className="text-3xl font-extrabold text-[#0B1F45]">
                  {platformUsers.length}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="space-y-1 p-5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>{t('admin.totalJobs')}</span>
                  <Briefcase className="h-4 w-4 text-[#2563EB]" />
                </div>
                <p className="text-3xl font-extrabold text-[#0B1F45]">{jobs.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="space-y-1 p-5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>{t('admin.pendingCompanies')}</span>
                  <Building2 className="h-4 w-4 text-amber-600" />
                </div>
                <p className="text-3xl font-extrabold text-amber-600">
                  {pendingCompaniesCount}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="space-y-1 p-5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>{t('admin.openReports')}</span>
                  <AlertTriangle className="h-4 w-4 text-rose-600" />
                </div>
                <p className="text-3xl font-extrabold text-rose-600">
                  {openReportsCount}
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardContent className="space-y-4 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="flex items-center gap-2 text-base font-bold text-[#0B1F45]">
                    <Activity className="h-4 w-4 text-[#2563EB]" />
                    {t('admin.aiTelemetryTitle')}
                  </h2>
                  <Badge variant="demo">{t('common.demoBannerTitle')}</Badge>
                </div>
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={DEMO_AI_TELEMETRY}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="requests"
                        stroke="#2563EB"
                        fill="#38BDF8"
                        fillOpacity={0.25}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="space-y-4 p-6">
                <h2 className="flex items-center gap-2 text-base font-bold text-[#0B1F45]">
                  <ShieldCheck className="h-4 w-4 text-[#2563EB]" />
                  Platform Governance Settings
                </h2>
                <div className="space-y-3 text-xs text-slate-600">
                  <div className="rounded-xl bg-[#F4F8FF] p-3">
                    <p className="font-bold text-[#0B1F45]">Admin Self-Registration</p>
                    <p className="mt-0.5">Blocked on public signup forms</p>
                  </div>
                  <div className="rounded-xl bg-[#F4F8FF] p-3">
                    <p className="font-bold text-[#0B1F45]">Fee-Request Rule Signal</p>
                    <p className="mt-0.5">Active on all newly posted jobs</p>
                  </div>
                  <label className="flex items-center justify-between rounded-xl border border-slate-200 p-3">
                    <span className="font-semibold text-[#0B1F45]">
                      Read-Only Maintenance Preview
                    </span>
                    <input
                      type="checkbox"
                      checked={maintenanceMode}
                      onChange={(e) => {
                        setMaintenanceMode(e.target.checked);
                        showToast('Platform setting toggled (demo state).', 'info');
                      }}
                      className="h-4 w-4 text-[#2563EB]"
                    />
                  </label>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'companies' && (
        <TableWrapper>
          <thead className="bg-[#F4F8FF] text-xs font-bold uppercase text-slate-600">
            <tr>
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">Industry</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {companies.map((company) => (
              <tr key={company.id}>
                <td className="px-4 py-3 font-semibold text-[#0B1F45]">{company.name}</td>
                <td className="px-4 py-3 text-slate-600">{company.industry}</td>
                <td className="px-4 py-3 text-slate-500">{company.location}</td>
                <td className="px-4 py-3">
                  <Badge
                    variant={
                      company.verificationStatus === 'Verified'
                        ? 'success'
                        : company.verificationStatus === 'Flagged'
                        ? 'danger'
                        : 'warning'
                    }
                  >
                    {company.verificationStatus}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        updateCompanyVerification(company.id, 'Verified', actorName);
                        showToast(t('toast.companyVerified'), 'success');
                      }}
                    >
                      {t('admin.approve')}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        updateCompanyVerification(company.id, 'Flagged', actorName);
                        showToast(t('toast.companyVerified'), 'info');
                      }}
                    >
                      {t('admin.flagJob')}
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      )}

      {activeTab === 'moderation' && (
        <div className="space-y-6">
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-[#0B1F45]">Safety Reports Queue</h2>
            <div className="grid gap-4">
              {reports.map((rep) => (
                <Card key={rep.id}>
                  <CardContent className="flex flex-wrap items-center justify-between gap-4 p-5">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          variant={
                            rep.severity === 'High'
                              ? 'danger'
                              : rep.severity === 'Medium'
                              ? 'warning'
                              : 'default'
                          }
                        >
                          {rep.severity} Severity
                        </Badge>
                        <Badge variant={rep.status === 'Open' ? 'warning' : 'success'}>
                          {rep.status}
                        </Badge>
                      </div>
                      <h3 className="text-sm font-bold text-[#0B1F45]">{rep.targetTitle}</h3>
                      <p className="text-xs text-slate-600">
                        <strong>{rep.reason}:</strong> {rep.details}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        Reported by {rep.reportedBy} on {rep.createdAt}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => {
                          updateReportStatus(rep.id, 'Reviewed', actorName);
                          showToast(t('toast.moderationUpdated'), 'success');
                        }}
                      >
                        {t('admin.resolveReport')}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          updateReportStatus(rep.id, 'Dismissed', actorName);
                          showToast(t('toast.moderationUpdated'), 'info');
                        }}
                      >
                        {t('admin.dismissReport')}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-[#0B1F45]">Job Approval & Moderation</h2>
            <TableWrapper>
              <thead className="bg-[#F4F8FF] text-xs font-bold uppercase text-slate-600">
                <tr>
                  <th className="px-4 py-3">Job Title</th>
                  <th className="px-4 py-3">Company</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Moderation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {jobs.map((job) => (
                  <tr key={job.id}>
                    <td className="px-4 py-3 font-semibold text-[#0B1F45]">{job.title}</td>
                    <td className="px-4 py-3 text-slate-600">{job.companyName}</td>
                    <td className="px-4 py-3">
                      <Badge
                        variant={
                          job.status === 'Active'
                            ? 'success'
                            : job.status === 'Pending Moderation'
                            ? 'warning'
                            : 'default'
                        }
                      >
                        {job.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            moderateJobStatus(job.id, 'Active', actorName);
                            showToast(t('toast.moderationUpdated'), 'success');
                          }}
                        >
                          {t('admin.approve')}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            moderateJobStatus(job.id, 'Closed', actorName);
                            showToast(t('toast.moderationUpdated'), 'info');
                          }}
                        >
                          {t('admin.reject')}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </TableWrapper>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="space-y-6">
          <TableWrapper>
            <thead className="bg-[#F4F8FF] text-xs font-bold uppercase text-slate-600">
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {platformUsers.map((u) => (
                <tr key={u.id}>
                  <td className="px-4 py-3 font-semibold text-[#0B1F45]">{u.name}</td>
                  <td className="px-4 py-3 text-slate-600">{u.email}</td>
                  <td className="px-4 py-3">
                    <Badge variant="primary">{u.role}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={u.status === 'Active' ? 'success' : 'danger'}>
                      {u.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        togglePlatformUserStatus(u.id, actorName);
                        showToast('User status updated.', 'info');
                      }}
                    >
                      {u.status === 'Active'
                        ? t('admin.suspendUser')
                        : t('admin.activateUser')}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </TableWrapper>

          <Card>
            <CardContent className="space-y-3 p-6">
              <h2 className="text-base font-bold text-[#0B1F45]">
                {t('admin.auditLogsTitle')}
              </h2>
              <div className="space-y-2">
                {auditLogs.map((log) => (
                  <div
                    key={log.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-[#F4F8FF]/60 px-4 py-2.5 text-xs"
                  >
                    <div>
                      <strong className="text-[#0B1F45]">{log.actor}</strong>{' '}
                      <span className="text-slate-600">{log.action}</span>{' '}
                      <span className="font-semibold text-[#2563EB]">{log.target}</span>
                    </div>
                    <span className="text-slate-400">{log.timestamp}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </DashboardLayout>
  );
}
