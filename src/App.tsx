import { useEffect, useState } from 'react';
import { CompanyProfileModal } from './components/CompanyProfileModal';
import { CompareView } from './components/CompareView';
import { LibraryView } from './components/LibraryView';
import { Navbar } from './components/Navbar';
import { ResourcesView } from './components/ResourcesView';
import { TemplateDetailModal } from './components/TemplateDetailModal';
import { WizardView } from './components/WizardView';
import { ActiveTab, CompanyProfile, RegulatoryTemplate } from './types/regulatory';
import { DEFAULT_COMPANY_PROFILE } from './utils/templateEngine';

const PROFILE_STORAGE_KEY = 'medreg_company_profile_v1';

function loadSavedProfile(): CompanyProfile {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_COMPANY_PROFILE;
    return { ...DEFAULT_COMPANY_PROFILE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_COMPANY_PROFILE;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('library');
  const [profile, setProfile] = useState<CompanyProfile>(loadSavedProfile);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<RegulatoryTemplate | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // ignore storage errors
    }
  }, [profile]);

  const notify = (msg: string) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <div className="app-shell">
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        profile={profile}
        onOpenProfile={() => setProfileModalOpen(true)}
      />

      <main className="main-content">
        {activeTab === 'library' && (
          <LibraryView
            profile={profile}
            onSelectTemplate={setSelectedTemplate}
            onNotify={notify}
          />
        )}
        {activeTab === 'compare' && (
          <CompareView
            profile={profile}
            onSelectTemplate={setSelectedTemplate}
            onNotify={notify}
          />
        )}
        {activeTab === 'wizard' && (
          <WizardView
            profile={profile}
            onSelectTemplate={setSelectedTemplate}
            onNotify={notify}
          />
        )}
        {activeTab === 'resources' && <ResourcesView />}
      </main>

      <footer className="footer">
        <div
          className="container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <div>
            <strong>MedReg Atlas</strong> · 全球醫療器材法規範本中心（涵蓋 TW / US / EU / JP / CN / CA / UK / AU）
          </div>
          <div>
            法規架構僅供教育與建置參考，正式送審前請以主管機關最新公告為準。
          </div>
        </div>
      </footer>

      <CompanyProfileModal
        open={profileModalOpen}
        profile={profile}
        onSave={(next) => {
          setProfile(next);
          notify('已儲存公司與產品資訊，並即時套用至全部 35 份範本');
        }}
        onClose={() => setProfileModalOpen(false)}
      />

      <TemplateDetailModal
        template={selectedTemplate}
        profile={profile}
        onClose={() => setSelectedTemplate(null)}
        onOpenProfile={() => setProfileModalOpen(true)}
        onSelectTemplate={setSelectedTemplate}
        onNotify={notify}
      />

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
