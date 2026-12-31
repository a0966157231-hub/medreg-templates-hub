import { BookOpen, Building2, Compass, FileText, GitCompare, ShieldCheck } from 'lucide-react';
import { ActiveTab, CompanyProfile } from '../types/regulatory';

interface NavbarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  profile: CompanyProfile;
  onOpenProfile: () => void;
}

const TABS: { id: ActiveTab; label: string; icon: typeof FileText }[] = [
  { id: 'library', label: '法規範本庫', icon: FileText },
  { id: 'compare', label: '各國對照 & 落差分析', icon: GitCompare },
  { id: 'wizard', label: '法規路徑精靈', icon: Compass },
  { id: 'resources', label: '開源法規資源', icon: BookOpen },
];

export function Navbar({ activeTab, onTabChange, profile, onOpenProfile }: NavbarProps) {
  const isConfigured = Boolean(profile.companyName.trim() || profile.productName.trim());

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div
          className="brand"
          style={{ cursor: 'pointer' }}
          onClick={() => onTabChange('library')}
        >
          <div className="brand-mark">
            <ShieldCheck size={20} />
          </div>
          <div>
            <div className="brand-title">MedReg Atlas</div>
            <div className="brand-sub">全球醫材法規範本中心</div>
          </div>
        </div>

        <nav className="nav-tabs" aria-label="主要導覽">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => onTabChange(tab.id)}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <button type="button" className="profile-btn" onClick={onOpenProfile}>
          <Building2 size={15} />
          <span className={`profile-dot ${isConfigured ? 'configured' : ''}`} />
          <span>{isConfigured ? profile.companyName.slice(0, 8) || '已設定資料' : '公司資訊帶入'}</span>
        </button>
      </div>
    </header>
  );
}
