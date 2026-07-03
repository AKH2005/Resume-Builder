// ============================================
// RecruiterReviewPanel.jsx - Recruiter Simulation
// ============================================
// Visualizes review results with cards, progress bars,
// and color-coded recommendation badges.
// ============================================

import './index.css';
import { useState, useContext } from 'react';
import { ResumeContext } from '../../context/ResumeContext.jsx';
import { reviewResume } from '../../services/aiService.js';
import { 
  HiSparkles, 
  HiShieldCheck, 
  HiCheckCircle, 
  HiXCircle, 
  HiExclamationCircle, 
  HiListBullet,
  HiBriefcase,
  HiClock
} from 'react-icons/hi2';
import toast from 'react-hot-toast';

function RecruiterReviewPanel() {
  const { resume, updateRecruiterReview } = useContext(ResumeContext);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const review = resume.recruiterReview;

  const handleRunReview = async () => {
    if (!resume._id) return;
    setIsAnalyzing(true);
    try {
      const result = await reviewResume(resume._id);
      updateRecruiterReview(result);
      toast.success('Recruiter review completed!');
    } catch (error) {
      toast.error('Failed to run recruiter review');
    }
    setIsAnalyzing(false);
  };

  const getRecommendationStyle = (rec) => {
    switch (rec) {
      case 'Strong Hire':
        return { bg: '#dcfce7', text: '#15803d', border: '#bbf7d0', label: 'Strong Hire' };
      case 'Hire':
        return { bg: '#e0f2fe', text: '#0369a1', border: '#bae6fd', label: 'Hire' };
      case 'Borderline':
        return { bg: '#fef3c7', text: '#b45309', border: '#fde68a', label: 'Borderline' };
      case 'Reject':
        return { bg: '#fee2e2', text: '#b91c1c', border: '#fecaca', label: 'Reject / High Risk' };
      default:
        return { bg: '#f3f4f6', text: '#374151', border: '#e5e7eb', label: rec || 'Not Reviewed' };
    }
  };

  const getProgressColor = (score) => {
    if (score >= 80) return '#16a34a'; // Strong
    if (score >= 60) return '#d97706'; // Good
    return '#dc2626'; // Needs Work
  };

  const scoreMetrics = [
    { key: 'readability', label: 'Readability & Layout' },
    { key: 'technicalDepth', label: 'Technical Depth' },
    { key: 'leadership', label: 'Leadership & Initiative' },
    { key: 'communication', label: 'Communication Clarity' },
    { key: 'businessImpact', label: 'Business Impact' },
    { key: 'interviewReadiness', label: 'Interview Readiness' },
    { key: 'atsCompatibility', label: 'ATS Compatibility' },
  ];

  const recStyle = getRecommendationStyle(review?.hiringRecommendation);

  return (
    <div className="recruiter-review-container flex-col gap-md">
      {/* Header Context Banner */}
      <div className="context-banner">
        <div className="flex-row items-center gap-xs text-purple font-semibold text-xs">
          <HiBriefcase />
          <span>RECRUITER REVIEW MODE</span>
        </div>
        <p className="text-xs text-muted mt-xs">
          Simulating a Senior Technical Recruiter review for <strong>{resume.targetRole || 'Target Role'}</strong>.
          {resume.jobDescription ? ' (JD Matched)' : ' (General Audit)'}
        </p>
      </div>

      {isAnalyzing && (
        <div className="flex-center flex-col py-xl gap-sm card">
          <div className="spinner" />
          <p className="text-muted text-center font-medium">Recruiter is analyzing your resume...</p>
          <span className="text-xs text-muted">Evaluating keywords, impact, and skills</span>
        </div>
      )}

      {/* Empty State */}
      {!review && !isAnalyzing && (
        <div className="empty-state card">
          <div className="icon-circle icon-circle-purple mb-md">
            <HiShieldCheck />
          </div>
          <h3 className="heading-sm mb-xs">No Recruiter Review Yet</h3>
          <p className="text-muted text-center mb-lg">
            Let a senior technical recruiter analyze your resume sections, layouts, impact metrics, and skills alignment.
          </p>
          <button onClick={handleRunReview} className="btn btn-primary-gradient btn-full">
            Run Recruiter Review
          </button>
        </div>
      )}

      {/* Review Present State */}
      {review && !isAnalyzing && (
        <div className="flex-col gap-md">
          {/* Main Decision Card */}
          <div className="card decision-card flex-col gap-md">
            <div className="flex-between">
              <span className="label-text">Hiring Recommendation</span>
              <span 
                className="rec-badge" 
                style={{ 
                  backgroundColor: recStyle.bg, 
                  color: recStyle.text, 
                  borderColor: recStyle.border 
                }}
              >
                {recStyle.label}
              </span>
            </div>

            <div className="first-impression-box">
              <h4 className="box-title">First Impression</h4>
              <p className="box-text">"{review.firstImpression}"</p>
            </div>

            <div className="summary-box">
              <h4 className="box-title">Recruiter Executive Summary</h4>
              <p className="box-text">{review.recruiterSummary}</p>
            </div>
          </div>

          {/* Scores Breakdown */}
          <div className="card flex-col gap-sm">
            <h3 className="section-title">Evaluation Metrics</h3>
            <div className="flex-col gap-md" style={{ marginTop: '12px' }}>
              {scoreMetrics.map(({ key, label }) => {
                const score = review.scores?.[key] || 0;
                return (
                  <div key={key} className="flex-col gap-xs">
                    <div className="flex-between text-xs font-semibold">
                      <span style={{ color: '#374151' }}>{label}</span>
                      <span style={{ color: getProgressColor(score) }}>{score}/100</span>
                    </div>
                    <div className="custom-progress-bar-bg">
                      <div 
                        className="custom-progress-bar-fill" 
                        style={{ 
                          width: `${score}%`, 
                          backgroundColor: getProgressColor(score) 
                        }} 
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Strengths & Weaknesses (2-column layout) */}
          <div className="grid-2">
            <div className="card flex-col gap-sm">
              <div className="flex-row items-center gap-xs font-bold text-success text-xs">
                <HiCheckCircle />
                <span>STRENGTHS</span>
              </div>
              <ul className="bullet-list-rec">
                {(review.strengths || []).map((str, idx) => (
                  <li key={idx}>{str}</li>
                ))}
                {(review.strengths || []).length === 0 && <li className="text-muted text-xs">None highlighted</li>}
              </ul>
            </div>

            <div className="card flex-col gap-sm">
              <div className="flex-row items-center gap-xs font-bold text-danger text-xs">
                <HiXCircle />
                <span>WEAKNESSES</span>
              </div>
              <ul className="bullet-list-rec">
                {(review.weaknesses || []).map((weak, idx) => (
                  <li key={idx}>{weak}</li>
                ))}
                {(review.weaknesses || []).length === 0 && <li className="text-muted text-xs">None highlighted</li>}
              </ul>
            </div>
          </div>

          {/* Missing Skills & Keywords */}
          {(review.missingSkills?.length > 0 || review.missingKeywords?.length > 0) && (
            <div className="card flex-col gap-md">
              {review.missingSkills?.length > 0 && (
                <div className="flex-col gap-xs">
                  <span className="label-text">Missing Skills</span>
                  <div className="flex-row flex-wrap gap-xs">
                    {review.missingSkills.map((sk, idx) => (
                      <span key={idx} className="missing-tag">{sk}</span>
                    ))}
                  </div>
                </div>
              )}

              {review.missingKeywords?.length > 0 && (
                <div className="flex-col gap-xs">
                  <span className="label-text">Missing Keywords</span>
                  <div className="flex-row flex-wrap gap-xs">
                    {review.missingKeywords.map((kw, idx) => (
                      <span key={idx} className="missing-tag keyword-tag-style">{kw}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Top 5 Actionable Improvements */}
          {review.improvements?.length > 0 && (
            <div className="card flex-col gap-sm">
              <div className="flex-row items-center gap-xs font-bold text-purple text-xs mb-xs">
                <HiListBullet />
                <span>TOP 5 IMPROVEMENTS</span>
              </div>
              <div className="flex-col gap-sm">
                {review.improvements.map((imp, idx) => (
                  <div key={idx} className="improvement-row">
                    <span className="improvement-number">{idx + 1}</span>
                    <p className="text-xs text-muted" style={{ lineHeight: '1.5', flex: 1 }}>{imp}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Trigger Row */}
          <button 
            onClick={handleRunReview} 
            disabled={isAnalyzing} 
            className="btn btn-primary-gradient btn-full mt-sm"
          >
            Regenerate Review
          </button>
        </div>
      )}
    </div>
  );
}

export default RecruiterReviewPanel;
