// ============================================
// CareerIntelligencePanel.jsx - Career Strategist Dashboard
// ============================================
// Visualizes AI career insights, confidence indexes,
// capability quadrants, and structured learning roadmaps.
// ============================================

import './index.css';
import { useState, useContext } from 'react';
import { ResumeContext } from '../../context/ResumeContext.jsx';
import { getCareerIntelligence } from '../../services/aiService.js';
import { 
  HiAcademicCap, 
  HiLightBulb, 
  HiCheckCircle,
  HiBriefcase,
  HiClock,
  HiCpuChip,
  HiChatBubbleBottomCenterText,
  HiClipboardDocumentList
} from 'react-icons/hi2';
import toast from 'react-hot-toast';

function CareerIntelligencePanel() {
  const { resume, updateCareerIntelligence } = useContext(ResumeContext);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const career = resume.careerIntelligence;

  const handleRunAnalysis = async () => {
    if (!resume._id) return;
    setIsAnalyzing(true);
    try {
      const result = await getCareerIntelligence(resume._id);
      updateCareerIntelligence(result);
      toast.success('Career intelligence analysis complete!');
    } catch (error) {
      toast.error('Failed to run career intelligence analysis');
    }
    setIsAnalyzing(false);
  };

  const getConfidenceColor = (score) => {
    if (score >= 80) return '#16a34a'; // High Confidence
    if (score >= 60) return '#d97706'; // Moderate
    return '#dc2626'; // Low
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleString('en-US', {
      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  return (
    <div className="career-intelligence-container flex-col gap-md">
      
      {/* Distinction Header Note */}
      <div className="distinction-note">
        <h4 className="note-title flex-row items-center gap-xs">
          <HiLightBulb />
          <span>SaaS System Methodology Notice</span>
        </h4>
        <p className="note-body">
          <strong>Deterministic Programmatic Audits:</strong> ATS Word Counts, contact parameters, and Section Completeness are computed precisely using exact backend regex algorithms.<br />
          <strong>AI Strategic Predictions:</strong> Career Readiness, Technical Depth, Leadership potential, and confidence ratings are estimated using our LLM Strategy engine.
        </p>
      </div>

      {isAnalyzing && (
        <div className="flex-center flex-col py-xl gap-sm card">
          <div className="spinner" />
          <p className="text-muted text-center font-medium">AI Career Strategist is reviewing your background...</p>
          <span className="text-xs text-muted">Building skills timeline and learning roadmaps</span>
        </div>
      )}

      {/* Empty State */}
      {!career && !isAnalyzing && (
        <div className="empty-state card">
          <div className="icon-circle icon-circle-purple mb-md">
            <HiAcademicCap />
          </div>
          <h3 className="heading-sm mb-xs">No Career Intelligence Analysis</h3>
          <p className="text-muted text-center mb-lg">
            Analyze your technical strengths, communication structure, leadership capability, and build a customized roadmap to acquire missing skills.
          </p>
          <button onClick={handleRunAnalysis} className="btn btn-primary-gradient btn-full">
            Generate Career Dashboard
          </button>
        </div>
      )}

      {/* Career Dashboard */}
      {career && !isAnalyzing && (
        <div className="flex-col gap-md">
          
          {/* Top Level Summary Card */}
          <div className="card summary-card flex-col gap-sm">
            <div className="flex-between items-center">
              <span className="label-text">Strategic Assessment</span>
              
              {/* Confidence Circle/Badge */}
              <div 
                className="confidence-badge flex-row items-center gap-xs"
                style={{ 
                  backgroundColor: `${getConfidenceColor(career.aiConfidence)}15`,
                  color: getConfidenceColor(career.aiConfidence),
                  borderColor: `${getConfidenceColor(career.aiConfidence)}40`
                }}
              >
                <span className="confidence-dot" style={{ backgroundColor: getConfidenceColor(career.aiConfidence) }} />
                <span className="text-xs font-semibold">AI Confidence: {career.aiConfidence}%</span>
              </div>
            </div>
            
            <p className="assessment-text">
              {career.overallAssessment}
            </p>

            {career.analyzedAt && (
              <div className="flex-row items-center gap-xs text-muted text-xs border-top pt-sm mt-xs">
                <HiClock />
                <span>Last analyzed: {formatDate(career.analyzedAt)}</span>
              </div>
            )}
          </div>

          {/* Capability & Readiness Segments */}
          <div className="card flex-col gap-md">
            <h3 className="section-title">Capability Assessment</h3>
            
            <div className="flex-col gap-md" style={{ marginTop: '12px' }}>
              <div className="readiness-block flex-row items-start gap-sm">
                <div className="icon-circle-sm bg-blue-light text-blue mt-xs"><HiBriefcase /></div>
                <div className="flex-col flex-1">
                  <span className="readiness-label">Interview Readiness</span>
                  <p className="readiness-desc">{career.readiness?.interviewReadiness}</p>
                </div>
              </div>

              <div className="readiness-block flex-row items-start gap-sm">
                <div className="icon-circle-sm bg-purple-light text-purple mt-xs"><HiCpuChip /></div>
                <div className="flex-col flex-1">
                  <span className="readiness-label">Technical Strength & Depth</span>
                  <p className="readiness-desc">{career.readiness?.technicalStrength}</p>
                </div>
              </div>

              <div className="readiness-block flex-row items-start gap-sm">
                <div className="icon-circle-sm bg-pink-light text-pink mt-xs"><HiChatBubbleBottomCenterText /></div>
                <div className="flex-col flex-1">
                  <span className="readiness-label">Communication & Professional Voice</span>
                  <p className="readiness-desc">{career.readiness?.communicationStrength}</p>
                </div>
              </div>

              <div className="readiness-block flex-row items-start gap-sm">
                <div className="icon-circle-sm bg-amber-light text-amber mt-xs"><HiCheckCircle /></div>
                <div className="flex-col flex-1">
                  <span className="readiness-label">Leadership & Ownership potential</span>
                  <p className="readiness-desc">{career.readiness?.leadershipAssessment}</p>
                </div>
              </div>

              <div className="readiness-block flex-row items-start gap-sm">
                <div className="icon-circle-sm bg-teal-light text-teal mt-xs"><HiClipboardDocumentList /></div>
                <div className="flex-col flex-1">
                  <span className="readiness-label">Business & Operations Impact</span>
                  <p className="readiness-desc">{career.readiness?.businessImpactAssessment}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Missing Skills */}
          {career.missingSkills?.length > 0 && (
            <div className="card flex-col gap-sm">
              <h3 className="section-title">Identified Skill Gaps</h3>
              <p className="text-xs text-muted" style={{ marginBottom: '8px' }}>
                Mastering these subjects will significantly increase candidate value for target roles.
              </p>
              <div className="flex-row flex-wrap gap-xs">
                {career.missingSkills.map((sk, idx) => (
                  <span key={idx} className="missing-skill-badge">{sk}</span>
                ))}
              </div>
            </div>
          )}

          {/* Learning Roadmap Timeline */}
          {career.learningRoadmap?.length > 0 && (
            <div className="card flex-col gap-sm">
              <h3 className="section-title">Master Learning Roadmap</h3>
              <div className="timeline" style={{ marginTop: '16px' }}>
                {career.learningRoadmap.map((item, idx) => (
                  <div key={idx} className="timeline-item flex-row items-start gap-md">
                    <div className="timeline-node mt-xs" />
                    <div className="timeline-content flex-col flex-1 pb-md">
                      <div className="flex-between items-baseline gap-xs">
                        <span className="timeline-skill">{item.skill}</span>
                        <span className="timeline-timeframe shrink-0">{item.timeframe}</span>
                      </div>
                      
                      {item.steps?.length > 0 && (
                        <div style={{ marginTop: '8px' }}>
                          <span className="timeline-subheading">Action Plan</span>
                          <ul className="timeline-list">
                            {item.steps.map((st, sidx) => (
                              <li key={sidx}>{st}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {item.resources?.length > 0 && (
                        <div style={{ marginTop: '8px' }}>
                          <span className="timeline-subheading">Recommended Resources</span>
                          <div className="flex-row flex-wrap gap-xs mt-xs">
                            {item.resources.map((res, ridx) => (
                              <span key={ridx} className="roadmap-resource-tag">{res}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Trigger Row */}
          <button 
            onClick={handleRunAnalysis} 
            disabled={isAnalyzing} 
            className="btn btn-primary-gradient btn-full mt-sm"
          >
            Regenerate Intelligence
          </button>
        </div>
      )}
    </div>
  );
}

export default CareerIntelligencePanel;
