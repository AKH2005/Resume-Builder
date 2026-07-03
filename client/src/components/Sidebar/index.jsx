// ============================================
// Sidebar.jsx - Left Panel Tab Navigation
// ============================================
// Renders tab buttons and the active tab content.
// Tabs: Sections, AI Chat, ATS, Recruiter Review, Career AI, Templates
// ============================================

import './index.css';
import { useContext } from 'react';
import { ResumeContext } from '../../context/ResumeContext.jsx';
import SectionEditor from '../SectionEditor';
import ChatPanel from '../ChatPanel';
import AtsScorePanel from '../AtsScorePanel';
import TemplateSelector from '../TemplateSelector';
import RecruiterReviewPanel from '../RecruiterReviewPanel';
import CareerIntelligencePanel from '../CareerIntelligencePanel';
import { HiRectangleStack, HiChatBubbleLeftRight, HiChartBar, HiSquares2X2, HiBriefcase, HiAcademicCap } from 'react-icons/hi2';

const TABS = [
  { id: 'sections', label: 'Sections', icon: HiRectangleStack },
  { id: 'ai', label: 'AI Chat', icon: HiChatBubbleLeftRight },
  { id: 'ats', label: 'ATS', icon: HiChartBar },
  { id: 'recruiter', label: 'Recruiter Review', icon: HiBriefcase },
  { id: 'career', label: 'Career AI', icon: HiAcademicCap },
  { id: 'templates', label: 'Templates', icon: HiSquares2X2 },
];

function Sidebar() {
  const { activeTab, setActiveTab } = useContext(ResumeContext);

  const renderContent = () => {
    switch (activeTab) {
      case 'sections':
        return <SectionEditor />;
      case 'ai':
        return <ChatPanel />;
      case 'ats':
        return <AtsScorePanel />;
      case 'recruiter':
        return <RecruiterReviewPanel />;
      case 'career':
        return <CareerIntelligencePanel />;
      case 'templates':
        return <TemplateSelector />;
      default:
        return <SectionEditor />;
    }
  };

  return (
    <div className="sidebar">
      {/* Tab buttons */}
      <div className="sidebar-tabs">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`sidebar-tab ${activeTab === id ? 'sidebar-tab-active' : ''}`}
          >
            <Icon className="sidebar-tab-icon" />
            {label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="sidebar-content">
        {renderContent()}
      </div>
    </div>
  );
}

export default Sidebar;
