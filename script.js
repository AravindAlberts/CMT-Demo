// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Animate progress bars
    const progressBars = document.querySelectorAll('.progress-fill');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 500);
    });
});

// Modal functionality
function showModal(title, content) {
    const modal = document.getElementById('modal-overlay');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    
    modalTitle.textContent = title;
    modalBody.innerHTML = content;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('modal-overlay');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Demo screen functions
function showProfileDemo() {
    const content = `
        <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 30px;">
            <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #dee2e6;">
                <div style="text-align: center; margin-bottom: 20px;">
                    <div style="width: 80px; height: 80px; background: #0056b3; border-radius: 50%; margin: 0 auto 10px; display: flex; align-items: center; justify-content: center; color: white; font-size: 24px;">SJ</div>
                    <h5>Sarah Johnson</h5>
                    <p style="color: #666; margin: 5px 0;">Senior Manager</p>
                    <p style="color: #666; font-size: 12px;">Employee ID: EY001234</p>
                </div>
                
                <div style="background: #f8f9fa; padding: 15px; border-radius: 6px;">
                    <h6>Quick Stats</h6>
                    <div style="display: flex; justify-content: space-between; margin: 5px 0;">
                        <span>Tenure:</span>
                        <strong>3.5 years</strong>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin: 5px 0;">
                        <span>Assessments:</span>
                        <strong>12 completed</strong>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin: 5px 0;">
                        <span>Badges:</span>
                        <strong>15 earned</strong>
                    </div>
                </div>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #dee2e6;">
                <h5>Professional Information</h5>
                
                <div style="margin-bottom: 20px;">
                    <label style="font-weight: bold; display: block; margin-bottom: 5px;">Business Unit:</label>
                    <input type="text" value="Technology Consulting" style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px;" readonly>
                </div>
                
                <div style="margin-bottom: 20px;">
                    <label style="font-weight: bold; display: block; margin-bottom: 5px;">Reporting Manager:</label>
                    <input type="text" value="John Smith - Partner" style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px;" readonly>
                </div>
                
                <div style="margin-bottom: 20px;">
                    <label style="font-weight: bold; display: block; margin-bottom: 5px;">Key Result Areas (KRAs):</label>
                    <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px;">
                        <span style="background: #e7f3ff; padding: 5px 10px; border-radius: 15px; font-size: 12px;">Project Management</span>
                        <span style="background: #e7f3ff; padding: 5px 10px; border-radius: 15px; font-size: 12px;">Client Relations</span>
                        <span style="background: #e7f3ff; padding: 5px 10px; border-radius: 15px; font-size: 12px;">Team Leadership</span>
                        <span style="background: #e7f3ff; padding: 5px 10px; border-radius: 15px; font-size: 12px;">Strategic Planning</span>
                    </div>
                </div>
                
                <div style="margin-bottom: 20px;">
                    <label style="font-weight: bold; display: block; margin-bottom: 5px;">Career Aspirations:</label>
                    <select style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px;">
                        <option>Partner Track</option>
                        <option>Technical Specialist</option>
                        <option>Practice Leader</option>
                        <option>Client Service Director</option>
                    </select>
                </div>
                
                <div style="margin-bottom: 20px;">
                    <label style="font-weight: bold; display: block; margin-bottom: 5px;">Current Certifications:</label>
                    <div style="background: #f8f9fa; padding: 15px; border-radius: 6px;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                            <span>🏆 PMP (Project Management Professional)</span>
                            <span style="background: #28a745; color: white; padding: 2px 8px; border-radius: 12px; font-size: 11px;">Completed</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                            <span>☁️ AWS Solutions Architect</span>
                            <span style="background: #ffc107; padding: 2px 8px; border-radius: 12px; font-size: 11px;">In Progress (75%)</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span>📊 Tableau Desktop Specialist</span>
                            <span style="background: #dc3545; color: white; padding: 2px 8px; border-radius: 12px; font-size: 11px;">Expired</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    showModal('👤 Learner Profile Management', content);
}

function showDashboardDemo() {
    const content = `
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px;">
            <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #dee2e6; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                    <span style="font-weight: bold;">Learning Progress</span>
                    <span style="color: #28a745;">↗ +5% this week</span>
                </div>
                <div style="font-size: 32px; font-weight: bold; color: #0056b3; text-align: center; margin: 20px 0;">78%</div>
                <div style="background: #e9ecef; border-radius: 10px; height: 20px; margin: 10px 0;">
                    <div style="background: #28a745; height: 100%; width: 78%; border-radius: 10px;"></div>
                </div>
                <p style="text-align: center; margin: 10px 0;">7 of 9 modules completed</p>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #dee2e6; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                    <span style="font-weight: bold;">Badges Earned</span>
                    <span>🏆</span>
                </div>
                <div style="font-size: 32px; font-weight: bold; color: #0056b3; text-align: center; margin: 20px 0;">15</div>
                <div style="display: flex; gap: 5px; justify-content: center; flex-wrap: wrap;">
                    <span style="background: #28a745; color: white; padding: 3px 8px; border-radius: 12px; font-size: 11px;">Leadership</span>
                    <span style="background: #17a2b8; color: white; padding: 3px 8px; border-radius: 12px; font-size: 11px;">Analytics</span>
                    <span style="background: #ffc107; color: black; padding: 3px 8px; border-radius: 12px; font-size: 11px;">Communication</span>
                    <span style="background: #6f42c1; color: white; padding: 3px 8px; border-radius: 12px; font-size: 11px;">Innovation</span>
                </div>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #dee2e6; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                    <span style="font-weight: bold;">Next Assessment</span>
                    <span>⏰</span>
                </div>
                <div style="font-size: 32px; font-weight: bold; color: #dc3545; text-align: center; margin: 20px 0;">3</div>
                <p style="text-align: center; margin: 10px 0;">days remaining</p>
                <button style="background: #0056b3; color: white; padding: 10px; border: none; border-radius: 5px; width: 100%; margin-top: 10px;">Start Assessment</button>
            </div>
        </div>
        
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin-top: 20px;">
            <h5>📢 Recent Notifications</h5>
            <div style="background: #d1ecf1; padding: 10px; border-radius: 5px; margin: 10px 0;">
                📚 New course available: "Advanced Data Visualization" - Recommended based on your analytics gap
            </div>
            <div style="background: #fff3cd; padding: 10px; border-radius: 5px; margin: 10px 0;">
                ⏰ Reminder: Strategic Planning assessment due in 3 days
            </div>
            <div style="background: #d4edda; padding: 10px; border-radius: 5px; margin: 10px 0;">
                🎉 Congratulations! You've earned the "Communication Excellence" badge
            </div>
        </div>
    `;
    showModal('📊 Learner Dashboard', content);
}

function showAssessmentDemo() {
    const content = `
        <div style="background: white; padding: 20px; border-radius: 8px;">
            <div style="background: #f8f9fa; border-radius: 8px; padding: 20px; margin-bottom: 20px;">
                <h5>Question 3 of 15 - Strategic Leadership</h5>
                <p><strong>Scenario:</strong> Your team is facing a major deadline with limited resources. A key stakeholder is pushing for additional features that weren't in the original scope. How would you handle this situation while maintaining team morale and project quality?</p>
                <div style="background: #fff3cd; padding: 10px; border-radius: 5px; margin-top: 10px;">
                    <small>💡 <strong>Tip:</strong> Consider stakeholder management, resource allocation, and team dynamics in your response.</small>
                </div>
            </div>
            
            <div style="margin: 20px 0;">
                <label for="response"><strong>Your Response:</strong></label>
                <textarea id="response" style="width: 100%; height: 150px; padding: 15px; border: 2px solid #dee2e6; border-radius: 8px; font-family: Arial, sans-serif; font-size: 14px; resize: vertical;" placeholder="Type your detailed response here...">I would first schedule an immediate meeting with the stakeholder to understand the business rationale behind the additional features. I'd present a clear analysis of the impact on timeline, budget, and quality, offering alternatives such as a phased approach or post-launch implementation. 

For the team, I'd be transparent about the situation while emphasizing our commitment to quality and realistic timelines. I'd work with them to identify any quick wins or optimizations that could accommodate some requests without compromising the core deliverables.

The key is maintaining open communication with all parties while protecting the team from unrealistic expectations and ensuring we deliver a quality product on time.</textarea>
            </div>
            
            <div style="display: flex; gap: 10px; margin: 20px 0;">
                <button style="background: #0056b3; color: white; padding: 10px 20px; border: none; border-radius: 5px;" onclick="analyzeResponse()">🤖 Analyze Response</button>
                <button style="background: #6c757d; color: white; padding: 10px 20px; border: none; border-radius: 5px;">Save Draft</button>
                <button style="background: #28a745; color: white; padding: 10px 20px; border: none; border-radius: 5px;">Submit Answer</button>
            </div>
            
            <div id="ai-analysis" style="background: #e7f3ff; border-left: 4px solid #0056b3; padding: 15px; margin-top: 20px; border-radius: 0 8px 8px 0; display: none;">
                <h5>🤖 AI Analysis Results</h5>
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin: 15px 0;">
                    <div style="text-align: center;">
                        <div style="font-size: 24px; color: #28a745;">A-</div>
                        <div>Stakeholder Management</div>
                    </div>
                    <div style="text-align: center;">
                        <div style="font-size: 24px; color: #28a745;">A</div>
                        <div>Team Leadership</div>
                    </div>
                    <div style="text-align: center;">
                        <div style="font-size: 24px; color: #ffc107;">B+</div>
                        <div>Problem Solving</div>
                    </div>
                </div>
                <p><strong>Strengths:</strong> Excellent stakeholder communication approach, strong team protection instincts, realistic timeline management.</p>
                <p><strong>Areas for improvement:</strong> Could include more specific risk mitigation strategies and quantitative impact analysis.</p>
                <p><strong>Behavioral indicators:</strong> Shows collaborative leadership style with strong ethical foundation.</p>
            </div>
        </div>
    `;
    showModal('📝 Interactive Assessment', content);
}

function analyzeResponse() {
    const analysisDiv = document.getElementById('ai-analysis');
    if (analysisDiv) {
        analysisDiv.style.display = 'block';
        analysisDiv.scrollIntoView({ behavior: 'smooth' });
    }
}

function showProctoringDemo() {
    const content = `
        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 20px; margin: 20px 0;">
            <div style="background: #000; border-radius: 8px; height: 300px; display: flex; align-items: center; justify-content: center; color: white; font-size: 18px; position: relative;">
                <div style="position: absolute; top: 10px; left: 10px; background: rgba(255, 0, 0, 0.8); color: white; padding: 5px 10px; border-radius: 4px; font-size: 12px;">● REC</div>
                <div style="text-align: center;">
                    <div style="font-size: 48px; margin-bottom: 10px;">👤</div>
                    <div>Webcam Feed Active</div>
                    <div style="font-size: 12px; margin-top: 10px;">AI monitoring in progress...</div>
                </div>
            </div>
            
            <div style="background: white; border-radius: 8px; padding: 20px; border: 1px solid #dee2e6;">
                <h5>Real-time Metrics</h5>
                
                <div style="margin-bottom: 15px; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                    <div>Focus Score</div>
                    <div style="font-size: 24px; font-weight: bold; margin: 5px 0; color: #28a745;">94%</div>
                    <div style="background: #d4edda; color: #155724; padding: 3px 8px; border-radius: 12px; display: inline-block; font-size: 12px;">Excellent</div>
                </div>
                
                <div style="margin-bottom: 15px; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                    <div>Eye Tracking</div>
                    <div style="font-size: 24px; font-weight: bold; margin: 5px 0; color: #28a745;">✓</div>
                    <div style="background: #d4edda; color: #155724; padding: 3px 8px; border-radius: 12px; display: inline-block; font-size: 12px;">Normal patterns</div>
                </div>
                
                <div style="margin-bottom: 15px; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                    <div>Tab Switches</div>
                    <div style="font-size: 24px; font-weight: bold; margin: 5px 0; color: #ffc107;">2</div>
                    <div style="background: #fff3cd; color: #856404; padding: 3px 8px; border-radius: 12px; display: inline-block; font-size: 12px;">Acceptable</div>
                </div>
                
                <div style="margin-bottom: 15px; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                    <div>Idle Time</div>
                    <div style="font-size: 24px; font-weight: bold; margin: 5px 0; color: #dc3545;">67s</div>
                    <div style="background: #f8d7da; color: #721c24; padding: 3px 8px; border-radius: 12px; display: inline-block; font-size: 12px;">Elevated</div>
                </div>
            </div>
        </div>
        
        <div style="background: #e7f3ff; padding: 15px; border-radius: 8px; margin-top: 20px;">
            <h5>🤖 AI Analysis</h5>
            <p><strong>Behavior Pattern:</strong> Learner shows consistent engagement with brief moments of contemplation. Eye movement patterns indicate active reading and processing.</p>
            <p><strong>Integrity Score:</strong> 92/100 - High confidence in assessment authenticity</p>
            <p><strong>Recommendations:</strong> Continue monitoring. Alert if idle time exceeds 2 minutes.</p>
        </div>
    `;
    showModal('🎯 AI Proctoring Interface', content);
}

function showAIAnalysisDemo() {
    const content = `
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h5 style="color: white; margin-top: 0;">Analysis in Progress...</h5>
            <div style="background: rgba(255,255,255,0.2); border-radius: 4px; height: 8px; margin: 10px 0;">
                <div style="background: white; height: 100%; width: 85%; border-radius: 4px;"></div>
            </div>
            <p style="margin: 0; font-size: 14px;">Processing natural language response • Extracting behavioral indicators • Mapping to competency framework</p>
        </div>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #dee2e6;">
                <h5>📝 Response Analysis</h5>
                <div style="background: #f8f9fa; padding: 15px; border-radius: 6px; margin-bottom: 15px;">
                    <p style="font-style: italic; margin: 0;">"I would first schedule an immediate meeting with the stakeholder to understand the business rationale..."</p>
                </div>
                
                <h6>Key Phrases Detected:</h6>
                <div style="margin: 10px 0;">
                    <span style="background: #e7f3ff; padding: 3px 8px; border-radius: 12px; font-size: 11px; margin: 2px;">stakeholder management</span>
                    <span style="background: #e7f3ff; padding: 3px 8px; border-radius: 12px; font-size: 11px; margin: 2px;">transparent communication</span>
                    <span style="background: #e7f3ff; padding: 3px 8px; border-radius: 12px; font-size: 11px; margin: 2px;">team protection</span>
                    <span style="background: #e7f3ff; padding: 3px 8px; border-radius: 12px; font-size: 11px; margin: 2px;">quality focus</span>
                </div>
                
                <h6>Behavioral Indicators:</h6>
                <ul style="font-size: 14px;">
                    <li>Proactive communication approach</li>
                    <li>Collaborative problem-solving</li>
                    <li>Team-first mentality</li>
                    <li>Quality-driven decision making</li>
                </ul>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #dee2e6;">
                <h5>📊 Competency Mapping</h5>
                
                <div style="margin-bottom: 15px;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span>Leadership</span>
                        <span style="background: #28a745; color: white; padding: 2px 8px; border-radius: 12px; font-size: 12px;">A</span>
                    </div>
                    <div style="background: #e9ecef; border-radius: 4px; height: 6px; margin: 5px 0;">
                        <div style="background: #28a745; height: 100%; width: 90%; border-radius: 4px;"></div>
                    </div>
                    <p style="font-size: 12px; color: #666; margin: 0;">Strong team advocacy and transparent communication</p>
                </div>
                
                <div style="margin-bottom: 15px;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span>Stakeholder Management</span>
                        <span style="background: #28a745; color: white; padding: 2px 8px; border-radius: 12px; font-size: 12px;">A-</span>
                    </div>
                    <div style="background: #e9ecef; border-radius: 4px; height: 6px; margin: 5px 0;">
                        <div style="background: #28a745; height: 100%; width: 85%; border-radius: 4px;"></div>
                    </div>
                    <p style="font-size: 12px; color: #666; margin: 0;">Proactive engagement and business understanding</p>
                </div>
                
                <div style="margin-bottom: 15px;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span>Problem Solving</span>
                        <span style="background: #ffc107; padding: 2px 8px; border-radius: 12px; font-size: 12px;">B+</span>
                    </div>
                    <div style="background: #e9ecef; border-radius: 4px; height: 6px; margin: 5px 0;">
                        <div style="background: #ffc107; height: 100%; width: 75%; border-radius: 4px;"></div>
                    </div>
                    <p style="font-size: 12px; color: #666; margin: 0;">Good approach, could include more quantitative analysis</p>
                </div>
            </div>
        </div>
        
        <div style="background: #e7f3ff; padding: 20px; border-radius: 8px; margin-top: 20px;">
            <h5>🎯 AI Recommendations</h5>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px;">
                <div>
                    <h6>Immediate Development:</h6>
                    <ul style="font-size: 14px;">
                        <li>Risk Assessment Frameworks course</li>
                        <li>Quantitative Decision Making workshop</li>
                        <li>Advanced Project Analytics certification</li>
                    </ul>
                </div>
                <div>
                    <h6>Strengths to Leverage:</h6>
                    <ul style="font-size: 14px;">
                        <li>Mentor junior team members in leadership</li>
                        <li>Lead stakeholder engagement initiatives</li>
                        <li>Participate in cross-functional projects</li>
                    </ul>
                </div>
            </div>
        </div>
    `;
    showModal('🤖 AI Competency Analysis Engine', content);
}

function showLearningJourneyDemo() {
    const content = `
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 30px;">
            <div style="border: 3px solid #dc3545; background: white; padding: 20px; border-radius: 12px;">
                <h5 style="color: #dc3545; margin-top: 0;">🎯 Core (Required)</h5>
                
                <div style="margin-bottom: 15px; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-weight: bold;">Strategic Planning Fundamentals</span>
                        <span style="color: #28a745;">✓</span>
                    </div>
                    <div style="font-size: 12px; color: #666;">EY LMS • 4 hours • Completed</div>
                </div>
                
                <div style="margin-bottom: 15px; padding: 10px; background: #fff3cd; border-radius: 6px; border-left: 4px solid #ffc107;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-weight: bold;">Risk Assessment & Mitigation</span>
                        <span style="color: #ffc107;">📚</span>
                    </div>
                    <div style="font-size: 12px; color: #666;">Coursera • 6 hours • In Progress (60%)</div>
                    <div style="background: #e9ecef; border-radius: 4px; height: 4px; margin: 5px 0;">
                        <div style="background: #ffc107; height: 100%; width: 60%; border-radius: 4px;"></div>
                    </div>
                </div>
                
                <div style="margin-bottom: 15px; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-weight: bold;">Financial Analysis for Managers</span>
                        <span style="color: #dc3545;">⏳</span>
                    </div>
                    <div style="font-size: 12px; color: #666;">Udemy • 8 hours • Not Started</div>
                </div>
                
                <button style="width: 100%; background: #dc3545; color: white; padding: 10px; border: none; border-radius: 5px;">Continue Core Path</button>
            </div>
            
            <div style="border: 3px solid #ffc107; background: white; padding: 20px; border-radius: 12px;">
                <h5 style="color: #ffc107; margin-top: 0;">🚀 Accelerator (Optional)</h5>
                
                <div style="margin-bottom: 15px; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-weight: bold;">Advanced Data Analytics</span>
                        <span style="color: #0056b3;">🔥</span>
                    </div>
                    <div style="font-size: 12px; color: #666;">Coursera • 12 hours • AI Recommended</div>
                    <div style="background: #e7f3ff; padding: 5px; border-radius: 4px; margin-top: 5px; font-size: 11px;">
                        💡 Addresses your Analytics competency gap
                    </div>
                </div>
                
                <div style="margin-bottom: 15px; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-weight: bold;">Agile Project Management</span>
                        <span style="color: #28a745;">✓</span>
                    </div>
                    <div style="font-size: 12px; color: #666;">LinkedIn Learning • 3 hours • Completed</div>
                </div>
                
                <button style="width: 100%; background: #ffc107; color: black; padding: 10px; border: none; border-radius: 5px;">Explore Accelerators</button>
            </div>
            
            <div style="border: 3px solid #28a745; background: white; padding: 20px; border-radius: 12px;">
                <h5 style="color: #28a745; margin-top: 0;">⭐ Stretch (Aspirational)</h5>
                
                <div style="margin-bottom: 15px; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-weight: bold;">Executive Leadership Program</span>
                        <span style="color: #dc3545;">🔒</span>
                    </div>
                    <div style="font-size: 12px; color: #666;">EY Executive Education • 40 hours</div>
                    <div style="background: #fff3cd; padding: 5px; border-radius: 4px; margin-top: 5px; font-size: 11px;">
                        ⚠️ Requires Senior Manager level + nomination
                    </div>
                </div>
                
                <div style="margin-bottom: 15px; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-weight: bold;">Business Development Mastery</span>
                        <span style="color: #6c757d;">📅</span>
                    </div>
                    <div style="font-size: 12px; color: #666;">External Program • 20 hours • Q3 2025</div>
                </div>
                
                <button style="width: 100%; background: #28a745; color: white; padding: 10px; border: none; border-radius: 5px;">View Stretch Goals</button>
            </div>
        </div>
        
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px;">
            <h5 style="color: white; margin-top: 0;">🤖 AI Journey Optimization</h5>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;">
                <div>
                    <h6 style="color: white;">Dynamic Adjustments:</h6>
                    <ul style="font-size: 14px;">
                        <li>Path updates based on assessment results</li>
                        <li>Real-time competency gap analysis</li>
                        <li>Industry trend integration</li>
                        <li>Peer learning pattern analysis</li>
                    </ul>
                </div>
                <div>
                    <h6 style="color: white;">Trigger Events:</h6>
                    <ul style="font-size: 14px;">
                        <li>Role change → New baseline assessment</li>
                        <li>Certification earned → Path recalibration</li>
                        <li>Performance review → Goal adjustment</li>
                        <li>Manager feedback → Custom recommendations</li>
                    </ul>
                </div>
            </div>
        </div>
    `;
    showModal('🗺️ Personalized Learning Journey', content);
}

function showProgressTrackerDemo() {
    const content = `
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 30px;">
            <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #dee2e6; text-align: center;">
                <div style="font-size: 36px; color: #0056b3; margin-bottom: 10px;">15</div>
                <div style="font-weight: bold; margin-bottom: 5px;">Badges Earned</div>
                <div style="font-size: 12px; color: #28a745;">+3 this month</div>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #dee2e6; text-align: center;">
                <div style="font-size: 36px; color: #28a745; margin-bottom: 10px;">78%</div>
                <div style="font-weight: bold; margin-bottom: 5px;">Journey Complete</div>
                <div style="font-size: 12px; color: #28a745;">+12% this quarter</div>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #dee2e6; text-align: center;">
                <div style="font-size: 36px; color: #ffc107; margin-bottom: 10px;">3</div>
                <div style="font-weight: bold; margin-bottom: 5px;">Days to Assessment</div>
                <div style="font-size: 12px; color: #dc3545;">Strategic Planning</div>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #dee2e6; text-align: center;">
                <div style="font-size: 36px; color: #17a2b8; margin-bottom: 10px;">42</div>
                <div style="font-weight: bold; margin-bottom: 5px;">Learning Hours</div>
                <div style="font-size: 12px; color: #666;">This quarter</div>
            </div>
        </div>
        
        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 30px;">
            <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #dee2e6;">
                <h5>📊 Competency Progress Over Time</h5>
                <div style="height: 200px; background: #f8f9fa; border-radius: 6px; display: flex; align-items: center; justify-content: center; margin: 20px 0;">
                    <div style="text-align: center;">
                        <div style="font-size: 48px; margin-bottom: 10px;">📈</div>
                        <div>Interactive Chart</div>
                        <div style="font-size: 12px; color: #666;">Leadership: A- → A | Analytics: C → B+ | Communication: A → A+</div>
                    </div>
                </div>
                
                <div style="display: flex; gap: 10px; margin-top: 15px;">
                    <button style="background: #0056b3; color: white; padding: 5px 10px; border: none; border-radius: 5px; font-size: 12px;">Last 30 Days</button>
                    <button style="background: #6c757d; color: white; padding: 5px 10px; border: none; border-radius: 5px; font-size: 12px;">Last Quarter</button>
                    <button style="background: #6c757d; color: white; padding: 5px 10px; border: none; border-radius: 5px; font-size: 12px;">Year to Date</button>
                </div>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #dee2e6;">
                <h5>🏆 Recent Achievements</h5>
                
                <div style="margin-bottom: 15px; padding: 10px; background: #d4edda; border-radius: 6px; border-left: 4px solid #28a745;">
                    <div style="font-weight: bold; font-size: 14px;">Communication Excellence</div>
                    <div style="font-size: 12px; color: #666;">Earned 2 days ago</div>
                </div>
                
                <div style="margin-bottom: 15px; padding: 10px; background: #d1ecf1; border-radius: 6px; border-left: 4px solid #17a2b8;">
                    <div style="font-weight: bold; font-size: 14px;">Project Management Pro</div>
                    <div style="font-size: 12px; color: #666;">Earned 1 week ago</div>
                </div>
                
                <div style="margin-bottom: 15px; padding: 10px; background: #fff3cd; border-radius: 6px; border-left: 4px solid #ffc107;">
                    <div style="font-weight: bold; font-size: 14px;">Analytics Fundamentals</div>
                    <div style="font-size: 12px; color: #666;">Earned 2 weeks ago</div>
                </div>
                
                <button style="width: 100%; background: #0056b3; color: white; padding: 8px; border: none; border-radius: 5px; font-size: 12px;">View All Badges</button>
            </div>
        </div>
    `;
    showModal('📈 Progress Tracking & Analytics', content);
}

function showTeamHeatmapDemo() {
    const content = `
        <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #dee2e6; margin-bottom: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h5 style="margin: 0;">Team: Technology Consulting - John Smith</h5>
                <div style="display: flex; gap: 10px;">
                    <select style="padding: 5px; border: 1px solid #ccc; border-radius: 4px;">
                        <option>All Competencies</option>
                        <option>Leadership Only</option>
                        <option>Technical Only</option>
                    </select>
                    <button style="background: #0056b3; color: white; padding: 5px 10px; border: none; border-radius: 5px; font-size: 12px;">Export Report</button>
                </div>
            </div>
            
            <table style="width: 100%; border-collapse: collapse;">
                <thead>
                    <tr style="background: #f8f9fa;">
                        <th style="padding: 12px; border: 1px solid #dee2e6; text-align: left;">Employee</th>
                        <th style="padding: 12px; border: 1px solid #dee2e6; text-align: center;">Leadership</th>
                        <th style="padding: 12px; border: 1px solid #dee2e6; text-align: center;">Technical</th>
                        <th style="padding: 12px; border: 1px solid #dee2e6; text-align: center;">Communication</th>
                        <th style="padding: 12px; border: 1px solid #dee2e6; text-align: center;">Analytics</th>
                        <th style="padding: 12px; border: 1px solid #dee2e6; text-align: center;">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding: 12px; border: 1px solid #dee2e6;">
                            <div style="display: flex; align-items: center;">
                                <div style="width: 32px; height: 32px; background: #0056b3; border-radius: 50%; margin-right: 10px; display: flex; align-items: center; justify-content: center; color: white; font-size: 12px;">SJ</div>
                                <div>
                                    <div style="font-weight: bold;">Sarah Johnson</div>
                                    <div style="font-size: 12px; color: #666;">Senior Manager</div>
                                </div>
                            </div>
                        </td>
                        <td style="padding: 12px; border: 1px solid #dee2e6; text-align: center; background: #28a745; color: white; font-weight: bold;">A</td>
                        <td style="padding: 12px; border: 1px solid #dee2e6; text-align: center; background: #ffc107; font-weight: bold;">B</td>
                        <td style="padding: 12px; border: 1px solid #dee2e6; text-align: center; background: #28a745; color: white; font-weight: bold;">A+</td>
                        <td style="padding: 12px; border: 1px solid #dee2e6; text-align: center; background: #dc3545; color: white; font-weight: bold;">C</td>
                        <td style="padding: 12px; border: 1px solid #dee2e6; text-align: center;">
                            <button style="background: #0056b3; color: white; padding: 3px 8px; border: none; border-radius: 5px; font-size: 11px;">View Details</button>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 12px; border: 1px solid #dee2e6;">
                            <div style="display: flex; align-items: center;">
                                <div style="width: 32px; height: 32px; background: #28a745; border-radius: 50%; margin-right: 10px; display: flex; align-items: center; justify-content: center; color: white; font-size: 12px;">MC</div>
                                <div>
                                    <div style="font-weight: bold;">Mike Chen</div>
                                    <div style="font-size: 12px; color: #666;">Manager</div>
                                </div>
                            </div>
                        </td>
                        <td style="padding: 12px; border: 1px solid #dee2e6; text-align: center; background: #ffc107; font-weight: bold;">B+</td>
                        <td style="padding: 12px; border: 1px solid #dee2e6; text-align: center; background: #28a745; color: white; font-weight: bold;">A</td>
                        <td style="padding: 12px; border: 1px solid #dee2e6; text-align: center; background: #ffc107; font-weight: bold;">B</td>
                        <td style="padding: 12px; border: 1px solid #dee2e6; text-align: center; background: #28a745; color: white; font-weight: bold;">A</td>
                        <td style="padding: 12px; border: 1px solid #dee2e6; text-align: center;">
                            <button style="background: #0056b3; color: white; padding: 3px 8px; border: none; border-radius: 5px; font-size: 11px;">View Details</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #dee2e6;">
                <h5>📊 Team Analytics</h5>
                <div style="margin-bottom: 15px;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                        <span>Team Average</span>
                        <span style="font-weight: bold;">B+</span>
                    </div>
                    <div style="background: #e9ecef; border-radius: 4px; height: 8px;">
                        <div style="background: #ffc107; height: 100%; width: 75%; border-radius: 4px;"></div>
                    </div>
                </div>
                
                <div style="margin-bottom: 15px;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                        <span>Strongest Area</span>
                        <span style="font-weight: bold; color: #28a745;">Technical Skills</span>
                    </div>
                </div>
                
                <div style="margin-bottom: 15px;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                        <span>Development Area</span>
                        <span style="font-weight: bold; color: #dc3545;">Leadership</span>
                    </div>
                </div>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #dee2e6;">
                <h5>🎯 Recommended Actions</h5>
                
                <div style="background: #fff3cd; padding: 10px; border-radius: 6px; margin-bottom: 10px; border-left: 4px solid #ffc107;">
                    <div style="font-weight: bold; font-size: 14px;">Sarah Johnson - Analytics Gap</div>
                    <div style="font-size: 12px; margin: 5px 0;">Assign "Advanced Data Analytics" course</div>
                    <button style="background: #0056b3; color: white; padding: 3px 8px; border: none; border-radius: 5px; font-size: 11px;">Assign Course</button>
                </div>
                
                <div style="background: #d4edda; padding: 10px; border-radius: 6px; margin-bottom: 10px; border-left: 4px solid #28a745;">
                    <div style="font-weight: bold; font-size: 14px;">Mike Chen - Promotion Ready</div>
                    <div style="font-size: 12px; margin: 5px 0;">Consider for Senior Manager role</div>
                    <button style="background: #0056b3; color: white; padding: 3px 8px; border: none; border-radius: 5px; font-size: 11px;">Nominate</button>
                </div>
            </div>
        </div>
    `;
    showModal('🔥 Team Competency Heatmap', content);
}

function showCoachingSignalsDemo() {
    const content = `
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h5 style="color: white; margin-top: 0;">🤖 AI Detection Engine</h5>
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px;">
                <div style="text-align: center;">
                    <div style="font-size: 24px; margin-bottom: 5px;">👁️</div>
                    <div style="font-size: 12px;">Engagement Monitoring</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 24px; margin-bottom: 5px;">📊</div>
                    <div style="font-size: 12px;">Performance Analysis</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 24px; margin-bottom: 5px;">🔄</div>
                    <div style="font-size: 12px;">Pattern Recognition</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 24px; margin-bottom: 5px;">⚡</div>
                    <div style="font-size: 12px;">Real-time Alerts</div>
                </div>
            </div>
        </div>
        
        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 20px;">
            <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #dee2e6;">
                <h5>🚨 Active Coaching Opportunities</h5>
                
                <div style="background: #f8d7da; padding: 15px; border-radius: 8px; margin-bottom: 15px; border-left: 4px solid #dc3545;">
                    <div style="font-weight: bold; color: #721c24;">🔴 High Priority - Sarah Johnson</div>
                    <div style="font-size: 14px; color: #721c24;">Analytics Module - Extended Disengagement</div>
                    <div style="background: rgba(255,255,255,0.8); padding: 10px; border-radius: 6px; margin: 10px 0;">
                        <div style="font-size: 13px; margin-bottom: 8px;"><strong>Signals Detected:</strong></div>
                        <ul style="font-size: 12px; margin: 0; padding-left: 20px;">
                            <li>No activity for 3 consecutive days</li>
                            <li>Multiple incomplete sessions (avg 2 min)</li>
                            <li>Assessment attempts declined from 3 to 0</li>
                            <li>Help requests increased by 200%</li>
                        </ul>
                    </div>
                    <div style="display: flex; gap: 8px; margin-top: 10px;">
                        <button style="background: #dc3545; color: white; padding: 5px 10px; border: none; border-radius: 5px; font-size: 12px;">Schedule 1:1</button>
                        <button style="background: #6c757d; color: white; padding: 5px 10px; border: none; border-radius: 5px; font-size: 12px;">Send Resources</button>
                        <button style="background: #17a2b8; color: white; padding: 5px 10px; border: none; border-radius: 5px; font-size: 12px;">Assign Mentor</button>
                    </div>
                </div>
                
                <div style="background: #fff3cd; padding: 15px; border-radius: 8px; margin-bottom: 15px; border-left: 4px solid #ffc107;">
                    <div style="font-weight: bold; color: #856404;">⚠️ Medium Priority - Mike Chen</div>
                    <div style="font-size: 14px; color: #856404;">Strategic Planning Assessment - Multiple Failures</div>
                    <div style="background: rgba(255,255,255,0.8); padding: 10px; border-radius: 6px; margin: 10px 0;">
                        <div style="font-size: 13px; margin-bottom: 8px;"><strong>Signals Detected:</strong></div>
                        <ul style="font-size: 12px; margin: 0; padding-left: 20px;">
                            <li>Failed assessment 3 times (threshold: 2)</li>
                            <li>Time spent per attempt decreasing</li>
                            <li>Similar struggle pattern in related modules</li>
                            <li>Peer comparison shows knowledge gap</li>
                        </ul>
                    </div>
                    <div style="display: flex; gap: 8px; margin-top: 10px;">
                        <button style="background: #ffc107; color: black; padding: 5px 10px; border: none; border-radius: 5px; font-size: 12px;">Provide Support</button>
                        <button style="background: #6c757d; color: white; padding: 5px 10px; border: none; border-radius: 5px; font-size: 12px;">Alternative Path</button>
                        <button style="background: #17a2b8; color: white; padding: 5px 10px; border: none; border-radius: 5px; font-size: 12px;">Study Group</button>
                    </div>
                </div>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #dee2e6;">
                <h5>📈 Coaching Analytics</h5>
                
                <div style="margin-bottom: 20px;">
                    <div style="text-align: center; margin-bottom: 10px;">
                        <div style="font-size: 32px; color: #dc3545;">7</div>
                        <div style="font-size: 14px;">Active Signals</div>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-size: 12px;">
                        <span style="color: #dc3545;">High: 2</span>
                        <span style="color: #ffc107;">Med: 3</span>
                        <span style="color: #17a2b8;">Low: 2</span>
                    </div>
                </div>
                
                <div style="margin-bottom: 20px;">
                    <h6>Signal Types</h6>
                    <div style="font-size: 12px; margin: 5px 0;">
                        <div style="display: flex; justify-content: space-between;">
                            <span>Disengagement</span>
                            <span>3</span>
                        </div>
                        <div style="display: flex; justify-content: space-between;">
                            <span>Performance Issues</span>
                            <span>2</span>
                        </div>
                        <div style="display: flex; justify-content: space-between;">
                            <span>Plateau Patterns</span>
                            <span>2</span>
                        </div>
                    </div>
                </div>
                
                <div style="margin-bottom: 20px;">
                    <h6>Response Rate</h6>
                    <div style="background: #e9ecef; border-radius: 4px; height: 8px; margin: 5px 0;">
                        <div style="background: #28a745; height: 100%; width: 85%; border-radius: 4px;"></div>
                    </div>
                    <div style="font-size: 12px; color: #666;">85% of signals addressed within 24h</div>
                </div>
            </div>
        </div>
    `;
    showModal('🎯 AI-Powered Coaching Signals', content);
}

// Close modal when clicking outside
document.addEventListener('click', function(event) {
    const modal = document.getElementById('modal-overlay');
    if (event.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});



function showAdminDemo() {
    const content = `
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 30px;">
            <div style="background: linear-gradient(135deg, #0056b3 0%, #004494 100%); color: white; padding: 20px; border-radius: 8px; text-align: center;">
                <div style="font-size: 36px; margin-bottom: 10px;">1,247</div>
                <div style="font-weight: bold;">Active Learners</div>
                <div style="font-size: 12px; margin-top: 5px;">↗ +8% this month</div>
            </div>
            
            <div style="background: linear-gradient(135deg, #28a745 0%, #20c997 100%); color: white; padding: 20px; border-radius: 8px; text-align: center;">
                <div style="font-size: 36px; margin-bottom: 10px;">89%</div>
                <div style="font-weight: bold;">Assessment Completion</div>
                <div style="font-size: 12px; margin-top: 5px;">↗ +5% this quarter</div>
            </div>
            
            <div style="background: linear-gradient(135deg, #ffc107 0%, #fd7e14 100%); color: white; padding: 20px; border-radius: 8px; text-align: center;">
                <div style="font-size: 36px; margin-bottom: 10px;">156</div>
                <div style="font-weight: bold;">Courses Available</div>
                <div style="font-size: 12px; margin-top: 5px;">+12 new this month</div>
            </div>
            
            <div style="background: linear-gradient(135deg, #17a2b8 0%, #6f42c1 100%); color: white; padding: 20px; border-radius: 8px; text-align: center;">
                <div style="font-size: 36px; margin-bottom: 10px;">2,341</div>
                <div style="font-weight: bold;">Badges Earned</div>
                <div style="font-size: 12px; margin-top: 5px;">↗ +156 this week</div>
            </div>
        </div>
        
        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 30px;">
            <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #dee2e6;">
                <div style="display: flex; justify-content: between; align-items: center; margin-bottom: 20px;">
                    <h5 style="margin: 0;">Organization-wide Learning Heatmap</h5>
                    <div style="display: flex; gap: 10px;">
                        <select style="padding: 5px; border: 1px solid #ccc; border-radius: 4px; font-size: 12px;">
                            <option>All Business Units</option>
                            <option>Technology Consulting</option>
                            <option>Financial Services</option>
                            <option>Risk Advisory</option>
                        </select>
                        <select style="padding: 5px; border: 1px solid #ccc; border-radius: 4px; font-size: 12px;">
                            <option>All Geographies</option>
                            <option>North America</option>
                            <option>Europe</option>
                            <option>Asia Pacific</option>
                        </select>
                    </div>
                </div>
                
                <table style="width: 100%; border-collapse: collapse; font-size: 12px;">
                    <thead>
                        <tr style="background: #f8f9fa;">
                            <th style="padding: 8px; border: 1px solid #dee2e6; text-align: left;">Business Unit</th>
                            <th style="padding: 8px; border: 1px solid #dee2e6; text-align: center;">Leadership</th>
                            <th style="padding: 8px; border: 1px solid #dee2e6; text-align: center;">Technical</th>
                            <th style="padding: 8px; border: 1px solid #dee2e6; text-align: center;">Communication</th>
                            <th style="padding: 8px; border: 1px solid #dee2e6; text-align: center;">Analytics</th>
                            <th style="padding: 8px; border: 1px solid #dee2e6; text-align: center;">Avg Score</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="padding: 8px; border: 1px solid #dee2e6;">Technology Consulting</td>
                            <td style="padding: 8px; border: 1px solid #dee2e6; text-align: center; background: #28a745; color: white; font-weight: bold;">A-</td>
                            <td style="padding: 8px; border: 1px solid #dee2e6; text-align: center; background: #28a745; color: white; font-weight: bold;">A</td>
                            <td style="padding: 8px; border: 1px solid #dee2e6; text-align: center; background: #ffc107; font-weight: bold;">B+</td>
                            <td style="padding: 8px; border: 1px solid #dee2e6; text-align: center; background: #ffc107; font-weight: bold;">B</td>
                            <td style="padding: 8px; border: 1px solid #dee2e6; text-align: center; background: #28a745; color: white; font-weight: bold;">A-</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px; border: 1px solid #dee2e6;">Financial Services</td>
                            <td style="padding: 8px; border: 1px solid #dee2e6; text-align: center; background: #ffc107; font-weight: bold;">B+</td>
                            <td style="padding: 8px; border: 1px solid #dee2e6; text-align: center; background: #ffc107; font-weight: bold;">B</td>
                            <td style="padding: 8px; border: 1px solid #dee2e6; text-align: center; background: #28a745; color: white; font-weight: bold;">A</td>
                            <td style="padding: 8px; border: 1px solid #dee2e6; text-align: center; background: #28a745; color: white; font-weight: bold;">A-</td>
                            <td style="padding: 8px; border: 1px solid #dee2e6; text-align: center; background: #ffc107; font-weight: bold;">B+</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px; border: 1px solid #dee2e6;">Risk Advisory</td>
                            <td style="padding: 8px; border: 1px solid #dee2e6; text-align: center; background: #28a745; color: white; font-weight: bold;">A</td>
                            <td style="padding: 8px; border: 1px solid #dee2e6; text-align: center; background: #ffc107; font-weight: bold;">B+</td>
                            <td style="padding: 8px; border: 1px solid #dee2e6; text-align: center; background: #ffc107; font-weight: bold;">B</td>
                            <td style="padding: 8px; border: 1px solid #dee2e6; text-align: center; background: #dc3545; color: white; font-weight: bold;">C+</td>
                            <td style="padding: 8px; border: 1px solid #dee2e6; text-align: center; background: #ffc107; font-weight: bold;">B</td>
                        </tr>
                    </tbody>
                </table>
                
                <div style="margin-top: 20px; display: flex; gap: 10px;">
                    <button style="background: #0056b3; color: white; padding: 8px 15px; border: none; border-radius: 5px; font-size: 12px;">Export Report</button>
                    <button style="background: #28a745; color: white; padding: 8px 15px; border: none; border-radius: 5px; font-size: 12px;">Schedule Report</button>
                    <button style="background: #17a2b8; color: white; padding: 8px 15px; border: none; border-radius: 5px; font-size: 12px;">Drill Down</button>
                </div>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #dee2e6;">
                <h5>🎯 Admin Actions</h5>
                
                <div style="background: #fff3cd; padding: 15px; border-radius: 6px; margin-bottom: 15px; border-left: 4px solid #ffc107;">
                    <div style="font-weight: bold; font-size: 14px;">Risk Advisory - Analytics Gap</div>
                    <div style="font-size: 12px; margin: 5px 0;">47% of team below target competency</div>
                    <button style="background: #0056b3; color: white; padding: 5px 10px; border: none; border-radius: 5px; font-size: 11px;">Assign Training</button>
                </div>
                
                <div style="background: #f8d7da; padding: 15px; border-radius: 6px; margin-bottom: 15px; border-left: 4px solid #dc3545;">
                    <div style="font-weight: bold; font-size: 14px;">Low Engagement Alert</div>
                    <div style="font-size: 12px; margin: 5px 0;">23 employees inactive >7 days</div>
                    <button style="background: #dc3545; color: white; padding: 5px 10px; border: none; border-radius: 5px; font-size: 11px;">Send Reminders</button>
                </div>
                
                <div style="background: #d4edda; padding: 15px; border-radius: 6px; margin-bottom: 15px; border-left: 4px solid #28a745;">
                    <div style="font-weight: bold; font-size: 14px;">Certification Milestone</div>
                    <div style="font-size: 12px; margin: 5px 0;">156 new badges earned this week</div>
                    <button style="background: #28a745; color: white; padding: 5px 10px; border: none; border-radius: 5px; font-size: 11px;">View Details</button>
                </div>
                
                <h6>System Health</h6>
                <div style="margin: 10px 0;">
                    <div style="display: flex; justify-content: space-between; font-size: 12px;">
                        <span>Platform Uptime</span>
                        <span style="color: #28a745; font-weight: bold;">99.8%</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-size: 12px;">
                        <span>API Response Time</span>
                        <span style="color: #28a745; font-weight: bold;">145ms</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-size: 12px;">
                        <span>Data Sync Status</span>
                        <span style="color: #28a745; font-weight: bold;">✓ Current</span>
                    </div>
                </div>
            </div>
        </div>
        
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px; margin-top: 20px;">
            <h5 style="color: white; margin-top: 0;">🔧 Admin Controls & Overrides</h5>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
                <div>
                    <h6 style="color: white;">Content Management</h6>
                    <ul style="font-size: 14px; margin: 0;">
                        <li>Course catalog updates</li>
                        <li>Assessment modifications</li>
                        <li>Learning path adjustments</li>
                        <li>Badge criteria changes</li>
                    </ul>
                </div>
                <div>
                    <h6 style="color: white;">User Management</h6>
                    <ul style="font-size: 14px; margin: 0;">
                        <li>Role assignments</li>
                        <li>Access permissions</li>
                        <li>Progress overrides</li>
                        <li>Manual certifications</li>
                    </ul>
                </div>
                <div>
                    <h6 style="color: white;">System Configuration</h6>
                    <ul style="font-size: 14px; margin: 0;">
                        <li>Integration settings</li>
                        <li>Notification preferences</li>
                        <li>Reporting schedules</li>
                        <li>Data retention policies</li>
                    </ul>
                </div>
            </div>
        </div>
    `;
    showModal('🛠️ Admin/L&D Dashboard', content);
}


// AI-Augmented Features Demo Functions
function showAIProctoringDemo() {
    const content = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px;">
            <div>
                <h5>🎥 Live Proctoring Session</h5>
                <div style="background: #000; border-radius: 8px; padding: 20px; color: white; text-align: center; margin-bottom: 20px;">
                    <div style="font-size: 48px; margin-bottom: 10px;">📹</div>
                    <div>Webcam Feed Active</div>
                    <div style="font-size: 12px; color: #ccc;">AI Monitoring in Progress</div>
                </div>
                
                <div style="background: #f8f9fa; padding: 15px; border-radius: 8px;">
                    <h6>Real-time Metrics</h6>
                    <div style="margin: 10px 0;">
                        <div style="display: flex; justify-content: space-between;">
                            <span>Eye Tracking:</span>
                            <span style="color: #28a745; font-weight: bold;">✓ Normal</span>
                        </div>
                        <div style="display: flex; justify-content: space-between;">
                            <span>Focus Score:</span>
                            <span style="color: #28a745; font-weight: bold;">94%</span>
                        </div>
                        <div style="display: flex; justify-content: space-between;">
                            <span>Tab Switches:</span>
                            <span style="color: #ffc107; font-weight: bold;">2</span>
                        </div>
                        <div style="display: flex; justify-content: space-between;">
                            <span>Idle Time:</span>
                            <span style="color: #28a745; font-weight: bold;">12s</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div>
                <h5>🤖 AI Analysis Dashboard</h5>
                <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                    <div style="font-size: 24px; margin-bottom: 10px;">Behavioral Analysis</div>
                    <div style="font-size: 14px;">Confidence Level: 96%</div>
                </div>
                
                <div style="background: #f8f9fa; padding: 15px; border-radius: 8px;">
                    <h6>Detected Patterns</h6>
                    <ul style="margin: 0; padding-left: 20px;">
                        <li>Consistent eye movement patterns</li>
                        <li>Normal typing rhythm</li>
                        <li>Appropriate response time</li>
                        <li>No suspicious behavior detected</li>
                    </ul>
                </div>
                
                <div style="background: #d4edda; padding: 15px; border-radius: 8px; margin-top: 15px; border-left: 4px solid #28a745;">
                    <strong>Assessment Status:</strong> Valid - No integrity concerns detected
                </div>
            </div>
        </div>
    `;
    showModal('🤖 AI Proctoring Demo', content);
}

function showGapFinderDemo() {
    const content = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px;">
            <div>
                <h5>🎯 Competency Gap Analysis</h5>
                <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                    <h6>Current vs Target Competencies</h6>
                    <div style="margin: 15px 0;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>Leadership</span>
                            <div style="display: flex; gap: 10px;">
                                <span style="background: #28a745; color: white; padding: 2px 8px; border-radius: 4px; font-size: 12px;">Current: A-</span>
                                <span style="background: #0056b3; color: white; padding: 2px 8px; border-radius: 4px; font-size: 12px;">Target: A</span>
                            </div>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>Technical Skills</span>
                            <div style="display: flex; gap: 10px;">
                                <span style="background: #ffc107; color: black; padding: 2px 8px; border-radius: 4px; font-size: 12px;">Current: B</span>
                                <span style="background: #0056b3; color: white; padding: 2px 8px; border-radius: 4px; font-size: 12px;">Target: A-</span>
                            </div>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>Data Analytics</span>
                            <div style="display: flex; gap: 10px;">
                                <span style="background: #dc3545; color: white; padding: 2px 8px; border-radius: 4px; font-size: 12px;">Current: C+</span>
                                <span style="background: #0056b3; color: white; padding: 2px 8px; border-radius: 4px; font-size: 12px;">Target: B+</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div style="background: #fff3cd; padding: 15px; border-radius: 8px; border-left: 4px solid #ffc107;">
                    <strong>Priority Gap:</strong> Data Analytics - Requires immediate attention
                </div>
            </div>
            
            <div>
                <h5>📚 AI-Generated Learning Path</h5>
                <div style="background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%); color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                    <div style="font-size: 18px; margin-bottom: 10px;">Personalized Recommendations</div>
                    <div style="font-size: 14px;">Based on role requirements and career goals</div>
                </div>
                
                <div style="background: #f8f9fa; padding: 15px; border-radius: 8px;">
                    <h6>Recommended Courses</h6>
                    <div style="margin: 15px 0;">
                        <div style="background: white; padding: 10px; border-radius: 6px; margin-bottom: 10px; border-left: 4px solid #dc3545;">
                            <strong>High Priority:</strong> Advanced Data Analytics (Coursera)
                            <div style="font-size: 12px; color: #666;">Est. completion: 6 weeks</div>
                        </div>
                        <div style="background: white; padding: 10px; border-radius: 6px; margin-bottom: 10px; border-left: 4px solid #ffc107;">
                            <strong>Medium Priority:</strong> Python for Data Science (Udemy)
                            <div style="font-size: 12px; color: #666;">Est. completion: 4 weeks</div>
                        </div>
                        <div style="background: white; padding: 10px; border-radius: 6px; margin-bottom: 10px; border-left: 4px solid #28a745;">
                            <strong>Enhancement:</strong> Leadership Excellence (Internal LMS)
                            <div style="font-size: 12px; color: #666;">Est. completion: 2 weeks</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    showModal('🧠 Competency Gap Finder', content);
}

function showSmartRecommendationsDemo() {
    const content = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px;">
            <div>
                <h5>🎯 Personalized Content Engine</h5>
                <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                    <div style="font-size: 18px; margin-bottom: 10px;">AI Matching Algorithm</div>
                    <div style="font-size: 14px;">89% relevance score based on learning patterns</div>
                </div>
                
                <div style="background: #f8f9fa; padding: 15px; border-radius: 8px;">
                    <h6>Learning Preferences Detected</h6>
                    <ul style="margin: 0; padding-left: 20px;">
                        <li>Prefers video content (78% engagement)</li>
                        <li>Best learning time: 9-11 AM</li>
                        <li>Completes courses in 2-week cycles</li>
                        <li>High engagement with interactive content</li>
                    </ul>
                </div>
            </div>
            
            <div>
                <h5>📊 Adaptive Learning Path</h5>
                <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                    <h6>Dynamic Difficulty Adjustment</h6>
                    <div style="margin: 15px 0;">
                        <div style="background: #e3f2fd; padding: 10px; border-radius: 6px; margin-bottom: 10px;">
                            <strong>Current Level:</strong> Intermediate
                            <div style="font-size: 12px; color: #666;">Based on assessment performance</div>
                        </div>
                        <div style="background: #f3e5f5; padding: 10px; border-radius: 6px; margin-bottom: 10px;">
                            <strong>Next Challenge:</strong> Advanced Analytics
                            <div style="font-size: 12px; color: #666;">Confidence threshold: 85%</div>
                        </div>
                    </div>
                </div>
                
                <div style="background: #d4edda; padding: 15px; border-radius: 8px; border-left: 4px solid #28a745;">
                    <strong>Peer Insights:</strong> Colleagues with similar profiles completed "Machine Learning Fundamentals" with 92% satisfaction
                </div>
            </div>
        </div>
        
        <div style="margin-top: 30px;">
            <h5>🚀 Career Progression Mapping</h5>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
                <div style="text-align: center; padding: 15px; background: #e8f5e8; border-radius: 8px;">
                    <div style="font-size: 24px; margin-bottom: 10px;">📈</div>
                    <div style="font-weight: bold;">Current Role</div>
                    <div style="font-size: 12px;">Senior Manager</div>
                </div>
                <div style="text-align: center; padding: 15px; background: #fff3e0; border-radius: 8px;">
                    <div style="font-size: 24px; margin-bottom: 10px;">🎯</div>
                    <div style="font-weight: bold;">Target Role</div>
                    <div style="font-size: 12px;">Partner Track</div>
                </div>
                <div style="text-align: center; padding: 15px; background: #f3e5f5; border-radius: 8px;">
                    <div style="font-size: 24px; margin-bottom: 10px;">⏱️</div>
                    <div style="font-weight: bold;">Est. Timeline</div>
                    <div style="font-size: 12px;">18-24 months</div>
                </div>
            </div>
        </div>
    `;
    showModal('🎯 Smart Recommendations Engine', content);
}

// System Integrations Demo Functions
function showIntegrationArchitectureDemo() {
    const content = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h5>🏗️ Enterprise Integration Architecture</h5>
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                <div style="font-size: 18px; margin-bottom: 10px;">Unified Data Ecosystem</div>
                <div style="font-size: 14px;">Real-time synchronization across all enterprise systems</div>
            </div>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 30px;">
            <div>
                <h6>🔄 Data Flow Management</h6>
                <div style="background: #f8f9fa; padding: 15px; border-radius: 8px;">
                    <ul style="margin: 0; padding-left: 20px;">
                        <li>Bi-directional data synchronization</li>
                        <li>Real-time API connections</li>
                        <li>Event-driven architecture</li>
                        <li>Automated data validation</li>
                        <li>Error handling & retry mechanisms</li>
                    </ul>
                </div>
                
                <div style="background: #d4edda; padding: 15px; border-radius: 8px; margin-top: 15px; border-left: 4px solid #28a745;">
                    <strong>Integration Health:</strong> 99.8% uptime across all connections
                </div>
            </div>
            
            <div>
                <h6>📊 System Performance Metrics</h6>
                <div style="background: #f8f9fa; padding: 15px; border-radius: 8px;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                        <span>API Response Time:</span>
                        <span style="color: #28a745; font-weight: bold;">145ms avg</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                        <span>Data Sync Frequency:</span>
                        <span style="color: #0056b3; font-weight: bold;">Every 5 minutes</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                        <span>Error Rate:</span>
                        <span style="color: #28a745; font-weight: bold;">0.02%</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                        <span>Active Connections:</span>
                        <span style="color: #0056b3; font-weight: bold;">12/12</span>
                    </div>
                </div>
                
                <div style="background: #e3f2fd; padding: 15px; border-radius: 8px; margin-top: 15px; border-left: 4px solid #2196f3;">
                    <strong>Security:</strong> End-to-end encryption with OAuth 2.0 authentication
                </div>
            </div>
        </div>
    `;
    showModal('🏗️ Integration Architecture Overview', content);
}

function showHRMSIntegrationDemo() {
    const content = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px;">
            <div>
                <h5>🏢 HRMS Data Synchronization</h5>
                <div style="background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%); color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                    <div style="font-size: 18px; margin-bottom: 10px;">SAP SuccessFactors Integration</div>
                    <div style="font-size: 14px;">Real-time employee data synchronization</div>
                </div>
                
                <div style="background: #f8f9fa; padding: 15px; border-radius: 8px;">
                    <h6>Synchronized Data Points</h6>
                    <ul style="margin: 0; padding-left: 20px;">
                        <li>Employee profiles & org structure</li>
                        <li>Role changes & promotions</li>
                        <li>Performance review scores</li>
                        <li>Goal setting & tracking</li>
                        <li>Manager assignments</li>
                    </ul>
                </div>
            </div>
            
            <div>
                <h5>📊 Integration Status</h5>
                <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                    <h6>Live Connection Status</h6>
                    <div style="margin: 15px 0;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>SAP SuccessFactors:</span>
                            <span style="color: #28a745; font-weight: bold;">✓ Connected</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>Oracle HCM:</span>
                            <span style="color: #28a745; font-weight: bold;">✓ Connected</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>Last Sync:</span>
                            <span style="color: #0056b3; font-weight: bold;">2 minutes ago</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>Records Synced:</span>
                            <span style="color: #0056b3; font-weight: bold;">1,247 employees</span>
                        </div>
                    </div>
                </div>
                
                <div style="background: #d4edda; padding: 15px; border-radius: 8px; border-left: 4px solid #28a745;">
                    <strong>Auto-trigger:</strong> Learning paths updated automatically when role changes detected
                </div>
            </div>
        </div>
    `;
    showModal('🏢 HRMS Integration Dashboard', content);
}

function showLMSIntegrationDemo() {
    const content = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px;">
            <div>
                <h5>📚 Learning Management Integration</h5>
                <div style="background: linear-gradient(135deg, #4834d4 0%, #686de0 100%); color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                    <div style="font-size: 18px; margin-bottom: 10px;">Multi-Platform Content Aggregation</div>
                    <div style="font-size: 14px;">Unified access to all learning resources</div>
                </div>
                
                <div style="background: #f8f9fa; padding: 15px; border-radius: 8px;">
                    <h6>Connected Platforms</h6>
                    <div style="margin: 15px 0;">
                        <div style="background: white; padding: 10px; border-radius: 6px; margin-bottom: 10px; border-left: 4px solid #0077b5;">
                            <strong>LinkedIn Learning:</strong> 16,000+ courses
                            <div style="font-size: 12px; color: #666;">Business, Technology, Creative</div>
                        </div>
                        <div style="background: white; padding: 10px; border-radius: 6px; margin-bottom: 10px; border-left: 4px solid #0056d2;">
                            <strong>Coursera:</strong> 4,000+ courses
                            <div style="font-size: 12px; color: #666;">University partnerships, Certificates</div>
                        </div>
                        <div style="background: white; padding: 10px; border-radius: 6px; margin-bottom: 10px; border-left: 4px solid #a435f0;">
                            <strong>Udemy:</strong> 210,000+ courses
                            <div style="font-size: 12px; color: #666;">Practical skills, Technology</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div>
                <h5>📊 Content Analytics</h5>
                <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                    <h6>Usage Statistics</h6>
                    <div style="margin: 15px 0;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>Active Courses:</span>
                            <span style="color: #0056b3; font-weight: bold;">156</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>Completion Rate:</span>
                            <span style="color: #28a745; font-weight: bold;">89%</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>Avg. Rating:</span>
                            <span style="color: #ffc107; font-weight: bold;">4.7/5</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>Certificates Earned:</span>
                            <span style="color: #0056b3; font-weight: bold;">2,341</span>
                        </div>
                    </div>
                </div>
                
                <div style="background: #e3f2fd; padding: 15px; border-radius: 8px; border-left: 4px solid #2196f3;">
                    <strong>Smart Curation:</strong> AI automatically suggests relevant courses based on role and skill gaps
                </div>
            </div>
        </div>
    `;
    showModal('📚 LMS Integration Dashboard', content);
}

function showProductivityIntegrationDemo() {
    const content = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px;">
            <div>
                <h5>💼 Productivity Tools Integration</h5>
                <div style="background: linear-gradient(135deg, #00d2d3 0%, #54a0ff 100%); color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                    <div style="font-size: 18px; margin-bottom: 10px;">Microsoft 365 Ecosystem</div>
                    <div style="font-size: 14px;">Seamless workflow integration</div>
                </div>
                
                <div style="background: #f8f9fa; padding: 15px; border-radius: 8px;">
                    <h6>Integrated Features</h6>
                    <ul style="margin: 0; padding-left: 20px;">
                        <li>Calendar sync for learning schedules</li>
                        <li>Teams notifications for deadlines</li>
                        <li>Outlook reminders for assessments</li>
                        <li>SharePoint document integration</li>
                        <li>OneNote learning journals</li>
                    </ul>
                </div>
            </div>
            
            <div>
                <h5>📅 Smart Scheduling</h5>
                <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                    <h6>Automated Calendar Management</h6>
                    <div style="margin: 15px 0;">
                        <div style="background: white; padding: 10px; border-radius: 6px; margin-bottom: 10px; border-left: 4px solid #28a745;">
                            <strong>Next Learning Block:</strong> Tomorrow 10:00 AM
                            <div style="font-size: 12px; color: #666;">Advanced Analytics Module 3</div>
                        </div>
                        <div style="background: white; padding: 10px; border-radius: 6px; margin-bottom: 10px; border-left: 4px solid #ffc107;">
                            <strong>Assessment Due:</strong> Friday 5:00 PM
                            <div style="font-size: 12px; color: #666;">Strategic Planning Assessment</div>
                        </div>
                        <div style="background: white; padding: 10px; border-radius: 6px; margin-bottom: 10px; border-left: 4px solid #17a2b8;">
                            <strong>Team Meeting:</strong> Next Monday 2:00 PM
                            <div style="font-size: 12px; color: #666;">Learning Progress Review</div>
                        </div>
                    </div>
                </div>
                
                <div style="background: #d4edda; padding: 15px; border-radius: 8px; border-left: 4px solid #28a745;">
                    <strong>Auto-blocking:</strong> Learning time automatically protected in calendar
                </div>
            </div>
        </div>
    `;
    showModal('💼 Productivity Integration Dashboard', content);
}

function showCertificationIntegrationDemo() {
    const content = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px;">
            <div>
                <h5>🏆 Certification Management</h5>
                <div style="background: linear-gradient(135deg, #ff9ff3 0%, #f368e0 100%); color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                    <div style="font-size: 18px; margin-bottom: 10px;">AccredHub Integration</div>
                    <div style="font-size: 14px;">Automated credential verification</div>
                </div>
                
                <div style="background: #f8f9fa; padding: 15px; border-radius: 8px;">
                    <h6>Verified Certifications</h6>
                    <div style="margin: 15px 0;">
                        <div style="background: white; padding: 10px; border-radius: 6px; margin-bottom: 10px; border-left: 4px solid #28a745;">
                            <strong>PMP Certification:</strong> ✓ Verified
                            <div style="font-size: 12px; color: #666;">Project Management Institute</div>
                        </div>
                        <div style="background: white; padding: 10px; border-radius: 6px; margin-bottom: 10px; border-left: 4px solid #ffc107;">
                            <strong>AWS Solutions Architect:</strong> In Progress
                            <div style="font-size: 12px; color: #666;">Expected completion: March 2024</div>
                        </div>
                        <div style="background: white; padding: 10px; border-radius: 6px; margin-bottom: 10px; border-left: 4px solid #17a2b8;">
                            <strong>Scrum Master:</strong> ✓ Verified
                            <div style="font-size: 12px; color: #666;">Scrum Alliance</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div>
                <h5>📊 Badge Management</h5>
                <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                    <h6>Digital Badge Portfolio</h6>
                    <div style="margin: 15px 0;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>Total Badges:</span>
                            <span style="color: #0056b3; font-weight: bold;">12</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>Verified Credentials:</span>
                            <span style="color: #28a745; font-weight: bold;">8</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>In Progress:</span>
                            <span style="color: #ffc107; font-weight: bold;">3</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>Blockchain Verified:</span>
                            <span style="color: #17a2b8; font-weight: bold;">5</span>
                        </div>
                    </div>
                </div>
                
                <div style="background: #e3f2fd; padding: 15px; border-radius: 8px; border-left: 4px solid #2196f3;">
                    <strong>Auto-sync:</strong> New certifications automatically added to profile and skill matrix
                </div>
            </div>
        </div>
    `;
    showModal('🏆 Certification Integration Dashboard', content);
}

// System Behavior Demo Functions
function showSystemBehaviorDemo() {
    const content = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px;">
            <div>
                <h5>🔄 Dynamic System Response</h5>
                <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                    <div style="font-size: 18px; margin-bottom: 10px;">Event-Driven Architecture</div>
                    <div style="font-size: 14px;">Real-time adaptation to organizational changes</div>
                </div>
                
                <div style="background: #f8f9fa; padding: 15px; border-radius: 8px;">
                    <h6>Recent System Events</h6>
                    <div style="margin: 15px 0;">
                        <div style="background: white; padding: 10px; border-radius: 6px; margin-bottom: 10px; border-left: 4px solid #2196f3;">
                            <strong>Role Change Detected:</strong> Sarah Johnson
                            <div style="font-size: 12px; color: #666;">Senior Analyst → Manager | Auto-triggered competency reassessment</div>
                        </div>
                        <div style="background: white; padding: 10px; border-radius: 6px; margin-bottom: 10px; border-left: 4px solid #9c27b0;">
                            <strong>New Certification:</strong> Mike Chen
                            <div style="font-size: 12px; color: #666;">AWS Certified | Updated skill profile & advanced track activated</div>
                        </div>
                        <div style="background: white; padding: 10px; border-radius: 6px; margin-bottom: 10px; border-left: 4px solid #4caf50;">
                            <strong>Performance Review:</strong> Team Alpha
                            <div style="font-size: 12px; color: #666;">Q4 reviews completed | Learning goals aligned with performance targets</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div>
                <h5>⚡ Automated Responses</h5>
                <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                    <h6>System Actions Triggered</h6>
                    <div style="margin: 15px 0;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>Learning Paths Updated:</span>
                            <span style="color: #0056b3; font-weight: bold;">23</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>Competency Reassessments:</span>
                            <span style="color: #28a745; font-weight: bold;">8</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>Mentor Assignments:</span>
                            <span style="color: #ffc107; font-weight: bold;">5</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>Notifications Sent:</span>
                            <span style="color: #17a2b8; font-weight: bold;">156</span>
                        </div>
                    </div>
                </div>
                
                <div style="background: #d4edda; padding: 15px; border-radius: 8px; border-left: 4px solid #28a745;">
                    <strong>Response Time:</strong> Average 2.3 seconds for system-wide updates
                </div>
            </div>
        </div>
        
        <div style="margin-top: 30px;">
            <h5>🎯 Intelligent Workflow Automation</h5>
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px;">
                <div style="text-align: center; padding: 15px; background: #e3f2fd; border-radius: 8px;">
                    <div style="font-size: 24px; margin-bottom: 10px;">🔍</div>
                    <div style="font-weight: bold; font-size: 14px;">Detect</div>
                    <div style="font-size: 12px;">Organizational changes</div>
                </div>
                <div style="text-align: center; padding: 15px; background: #f3e5f5; border-radius: 8px;">
                    <div style="font-size: 24px; margin-bottom: 10px;">🧠</div>
                    <div style="font-weight: bold; font-size: 14px;">Analyze</div>
                    <div style="font-size: 12px;">Impact assessment</div>
                </div>
                <div style="text-align: center; padding: 15px; background: #e8f5e8; border-radius: 8px;">
                    <div style="font-size: 24px; margin-bottom: 10px;">⚡</div>
                    <div style="font-weight: bold; font-size: 14px;">Execute</div>
                    <div style="font-size: 12px;">Automated updates</div>
                </div>
                <div style="text-align: center; padding: 15px; background: #fff3e0; border-radius: 8px;">
                    <div style="font-size: 24px; margin-bottom: 10px;">📊</div>
                    <div style="font-weight: bold; font-size: 14px;">Monitor</div>
                    <div style="font-size: 12px;">Continuous optimization</div>
                </div>
            </div>
        </div>
    `;
    showModal('🧠 Dynamic System Behavior', content);
}

function showAIReevaluationDemo() {
    const content = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px;">
            <div>
                <h5>🤖 AI Continuous Learning Engine</h5>
                <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                    <div style="font-size: 18px; margin-bottom: 10px;">Adaptive Intelligence</div>
                    <div style="font-size: 14px;">Self-improving recommendation algorithms</div>
                </div>
                
                <div style="background: #f8f9fa; padding: 15px; border-radius: 8px;">
                    <h6>Learning Pattern Analysis</h6>
                    <ul style="margin: 0; padding-left: 20px;">
                        <li>Individual learning velocity tracking</li>
                        <li>Content engagement pattern recognition</li>
                        <li>Optimal difficulty curve calculation</li>
                        <li>Peer comparison and benchmarking</li>
                        <li>Predictive performance modeling</li>
                    </ul>
                </div>
            </div>
            
            <div>
                <h5>📊 Real-time Optimization</h5>
                <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                    <h6>Algorithm Performance Metrics</h6>
                    <div style="margin: 15px 0;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>Recommendation Accuracy:</span>
                            <span style="color: #28a745; font-weight: bold;">94.2%</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>Learning Path Completion:</span>
                            <span style="color: #28a745; font-weight: bold;">89.7%</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>User Satisfaction:</span>
                            <span style="color: #28a745; font-weight: bold;">4.8/5</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <span>Model Updates:</span>
                            <span style="color: #0056b3; font-weight: bold;">Daily</span>
                        </div>
                    </div>
                </div>
                
                <div style="background: #e3f2fd; padding: 15px; border-radius: 8px; border-left: 4px solid #2196f3;">
                    <strong>Machine Learning:</strong> Neural networks continuously refine based on 1M+ learning interactions
                </div>
            </div>
        </div>
        
        <div style="margin-top: 30px;">
            <h5>🎯 Personalization Engine</h5>
            <div style="background: #f8f9fa; padding: 20px; border-radius: 8px;">
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
                    <div style="text-align: center;">
                        <div style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; padding: 20px; border-radius: 8px; margin-bottom: 10px;">
                            <div style="font-size: 32px; margin-bottom: 10px;">🧠</div>
                            <div style="font-weight: bold;">Cognitive Load</div>
                        </div>
                        <div style="font-size: 12px;">Adjusts content complexity based on current cognitive capacity</div>
                    </div>
                    <div style="text-align: center;">
                        <div style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); color: white; padding: 20px; border-radius: 8px; margin-bottom: 10px;">
                            <div style="font-size: 32px; margin-bottom: 10px;">⏰</div>
                            <div style="font-weight: bold;">Optimal Timing</div>
                        </div>
                        <div style="font-size: 12px;">Identifies peak learning hours for maximum retention</div>
                    </div>
                    <div style="text-align: center;">
                        <div style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); color: white; padding: 20px; border-radius: 8px; margin-bottom: 10px;">
                            <div style="font-size: 32px; margin-bottom: 10px;">🎨</div>
                            <div style="font-weight: bold;">Learning Style</div>
                        </div>
                        <div style="font-size: 12px;">Adapts content format to individual preferences</div>
                    </div>
                </div>
            </div>
        </div>
    `;
    showModal('🤖 AI Reevaluation Process', content);
}

