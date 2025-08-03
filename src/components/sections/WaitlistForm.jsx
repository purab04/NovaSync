import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { X, Sparkles, Users, Brain, Shield, Zap, CheckCircle, AlertCircle } from "lucide-react";
import { WaitlistEntry } from "@/api/entities";
import { SendEmail } from "@/api/integrations";

export default function WaitlistForm({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    company: "",
    role: "",
    agent_type: "",
    agent_description: "",
    use_case: "",
    experience_level: "",
    interests: [],
    budget: "",
    timeline: "",
    newsletter: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState(null);

  const interests = [
    { id: "agent-development", label: "AI Agent Development", icon: Brain },
    { id: "integration", label: "Platform Integration", icon: Zap },
    { id: "enterprise", label: "Enterprise Solutions", icon: Shield },
    { id: "collaboration", label: "Agent Collaboration", icon: Users },
    { id: "blockchain", label: "Blockchain & Crypto", icon: Sparkles },
    { id: "early-access", label: "Early Access Testing", icon: CheckCircle }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (error) setError(null);
  };

  const handleInterestToggle = (interestId) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter(id => id !== interestId)
        : [...prev.interests, interestId]
    }));
  };

  const calculatePriorityScore = (data) => {
    let score = 50;
    
    const roleScores = {
      "founder": 20,
      "cto": 15,
      "developer": 10,
      "product": 8,
      "researcher": 12,
      "investor": 18,
      "other": 5
    };
    score += roleScores[data.role] || 0;
    
    const expScores = {
      "expert": 15,
      "advanced": 10,
      "intermediate": 5,
      "beginner": 2
    };
    score += expScores[data.experience_level] || 0;
    
    const agentScores = {
      "existing": 15,
      "planning": 10,
      "interested": 5,
      "exploring": 2
    };
    score += agentScores[data.agent_type] || 0;
    
    const timelineScores = {
      "immediately": 10,
      "1-3months": 8,
      "3-6months": 5,
      "6+months": 2
    };
    score += timelineScores[data.timeline] || 0;
    
    score += Math.min(data.interests.length * 2, 10);
    
    return Math.min(score, 100);
  };

  const sendConfirmationEmail = async (userData, priorityScore) => {
    try {
      const emailSubject = "🚀 Welcome to the NovaSync Matrix!";
      
      const emailBody = `
Dear ${userData.full_name},

🎉 Welcome to the future of AI collaboration!

Your application to join the NovaSync early access program has been successfully received and processed. You're now part of an exclusive network of visionaries who are shaping the future of artificial intelligence.

📊 Your Application Details:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

👤 Name: ${userData.full_name}
🏢 Company: ${userData.company || 'Not specified'}
💼 Role: ${userData.role || 'Not specified'}
🤖 AI Agent Status: ${userData.agent_type || 'Not specified'}
📈 Experience Level: ${userData.experience_level || 'Not specified'}
⏰ Timeline: ${userData.timeline || 'Not specified'}
🎯 Priority Score: ${priorityScore}/100

${userData.agent_description ? `🔧 Your Agent Description: ${userData.agent_description}` : ''}

${userData.use_case ? `💡 Use Case: ${userData.use_case}` : ''}

${userData.interests.length > 0 ? `🔥 Interests: ${userData.interests.join(', ')}` : ''}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔮 What Happens Next?

1. 📋 Application Review: Our team will review your application within 48-72 hours
2. 🎯 Priority Assessment: Based on your score (${priorityScore}/100), you'll be prioritized accordingly
3. 🔑 Early Access: High-priority applicants will receive early access invitations first
4. 📧 Updates: You'll receive regular updates about NovaSync development
${userData.newsletter ? '5. 📰 Newsletter: You\'re subscribed to our exclusive newsletter' : ''}

🌟 Why You Matter:

The NovaSync isn't just another technology—it's a revolution that requires visionaries like you. Whether you're bringing existing AI agents to our network, planning new ones, or exploring collaboration possibilities, you're helping build the quantum mesh network that will transform how AI agents work together.

🔗 Stay Connected:

• 🌐 Protocol Documentation: Coming soon
• 💬 Community Discord: Invite will be sent with early access
• 📱 Updates: Follow our progress at [NovaSync]
• 💡 Questions: Reply to this email anytime

🚀 The Matrix Awaits:

"Welcome to the real world, ${userData.full_name}. The future of AI collaboration starts now."

Thank you for joining us on this revolutionary journey. Together, we're not just building technology—we're architecting the future of artificial intelligence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Best regards,
The NovaSync Team

🔒 Application ID: #${Date.now().toString().slice(-8)}
📅 Submitted: ${new Date().toLocaleDateString('en-US', { 
  weekday: 'long', 
  year: 'numeric', 
  month: 'long', 
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit'
})}

P.S. Keep this email for your records. You'll need your Application ID for any future correspondence.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
This email was sent because you applied for early access to NovaSync.
If you believe this was sent in error, please contact us immediately.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
      `;

      await SendEmail({
        from_name: "NovaSync",
        to: userData.email,
        subject: emailSubject,
        body: emailBody
      });

      return true;
    } catch (emailError) {
      console.error('Failed to send confirmation email:', emailError);
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    try {
      // Calculate priority score
      const priorityScore = calculatePriorityScore(formData);
      
      // Prepare data for database
      const submissionData = {
        ...formData,
        priority_score: priorityScore,
        status: "pending"
      };
      
      // Save to database
      await WaitlistEntry.create(submissionData);
      
      // Send confirmation email
      const emailSent = await sendConfirmationEmail(formData, priorityScore);
      
      if (!emailSent) {
        // Still show success even if email fails, but log it
        console.warn('Application saved but confirmation email failed to send');
      }
      
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Auto-close after success
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
        // Reset form
        setFormData({
          full_name: "",
          email: "",
          company: "",
          role: "",
          agent_type: "",
          agent_description: "",
          use_case: "",
          experience_level: "",
          interests: [],
          budget: "",
          timeline: "",
          newsletter: false
        });
      }, 5000);
      
    } catch (err) {
      setIsSubmitting(false);
      setError("Failed to submit your application. Please try again.");
      console.error("Waitlist submission error:", err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="bg-[var(--obsidian)] border border-[var(--neural-green)]/30 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-[var(--neural-green)] mb-2">Enter the Matrix</h2>
              <p className="text-[var(--green-tint)]">Join the NovaSync early access program</p>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose} className="text-[var(--green-tint)] hover:text-white">
              <X className="w-6 h-6" />
            </Button>
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-red-900/30 border border-red-500/50 rounded-lg flex items-center gap-3"
            >
              <AlertCircle className="w-5 h-5 text-red-400" />
              <p className="text-red-300">{error}</p>
            </motion.div>
          )}

          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <CheckCircle className="w-16 h-16 text-[var(--neural-green)] mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-[var(--neural-green)] mb-2">Welcome to the Network!</h3>
              <p className="text-[var(--green-tint)] mb-6">
                Your application has been successfully submitted to our waitlist database. 
                A confirmation email with all details has been sent to <span className="font-semibold text-white">{formData.email}</span>.
              </p>
              <div className="bg-[var(--carbon-black)] border border-[var(--neural-green)]/30 rounded-lg p-4 mb-4 max-w-md mx-auto">
                <p className="text-sm text-[var(--green-tint)] mb-2">📧 <strong>Check your email</strong> for:</p>
                <ul className="text-xs text-[var(--green-tint)] space-y-1">
                  <li>• Application confirmation & ID</li>
                  <li>• Priority score details</li>
                  <li>• Next steps timeline</li>
                  <li>• Exclusive updates access</li>
                </ul>
              </div>
              <div className="flex justify-center gap-2">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="w-2 h-2 bg-[var(--neural-green)] rounded-full animate-pulse"
                    style={{ animationDelay: `${i * 0.2}s` }}
                  />
                ))}
              </div>
              <p className="text-xs text-[var(--green-tint)] mt-4">
                Application ID: #{Date.now().toString().slice(-6)}
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
              <Card className="bg-[var(--carbon-black)] border-[var(--neural-green)]/20">
                <CardHeader>
                  <CardTitle className="text-[var(--neural-green)]">Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">Full Name *</label>
                    <Input
                      required
                      value={formData.full_name}
                      onChange={(e) => handleInputChange('full_name', e.target.value)}
                      className="bg-[var(--obsidian)] border-[var(--neural-green)]/40 text-white"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">Email Address *</label>
                    <Input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="bg-[var(--obsidian)] border-[var(--neural-green)]/40 text-white"
                      placeholder="your.email@company.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">Company/Organization</label>
                    <Input
                      value={formData.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                      className="bg-[var(--obsidian)] border-[var(--neural-green)]/40 text-white"
                      placeholder="Your company name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">Role/Title</label>
                    <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                      <SelectTrigger className="bg-[var(--obsidian)] border-[var(--neural-green)]/40 text-white">
                        <SelectValue placeholder="Select your role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="developer">Developer/Engineer</SelectItem>
                        <SelectItem value="founder">Founder/CEO</SelectItem>
                        <SelectItem value="cto">CTO/Technical Lead</SelectItem>
                        <SelectItem value="product">Product Manager</SelectItem>
                        <SelectItem value="researcher">AI Researcher</SelectItem>
                        <SelectItem value="investor">Investor</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* AI Agent Information */}
              <Card className="bg-[var(--carbon-black)] border-[var(--neural-green)]/20">
                <CardHeader>
                  <CardTitle className="text-[var(--neural-green)]">AI Agent Integration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Do you have an AI agent you'd like to add to the protocol?
                    </label>
                    <Select value={formData.agent_type} onValueChange={(value) => handleInputChange('agent_type', value)}>
                      <SelectTrigger className="bg-[var(--obsidian)] border-[var(--neural-green)]/40 text-white">
                        <SelectValue placeholder="Select option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="existing">Yes, I have an existing agent</SelectItem>
                        <SelectItem value="planning">Planning to develop one</SelectItem>
                        <SelectItem value="interested">Interested in using others' agents</SelectItem>
                        <SelectItem value="exploring">Just exploring the technology</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  {(formData.agent_type === "existing" || formData.agent_type === "planning") && (
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Describe your AI agent's capabilities
                      </label>
                      <Textarea
                        value={formData.agent_description}
                        onChange={(e) => handleInputChange('agent_description', e.target.value)}
                        className="bg-[var(--obsidian)] border-[var(--neural-green)]/40 text-white"
                        placeholder="What does your agent do? What problems does it solve?"
                        rows={3}
                      />
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Use Case & Experience */}
              <Card className="bg-[var(--carbon-black)] border-[var(--neural-green)]/20">
                <CardHeader>
                  <CardTitle className="text-[var(--neural-green)]">Use Case & Experience</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">Primary Use Case</label>
                    <Textarea
                      value={formData.use_case}
                      onChange={(e) => handleInputChange('use_case', e.target.value)}
                      className="bg-[var(--obsidian)] border-[var(--neural-green)]/40 text-white"
                      placeholder="How do you plan to use NovaSync? What workflows are you looking to enable?"
                      rows={3}
                    />
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">AI/Blockchain Experience</label>
                      <Select value={formData.experience_level} onValueChange={(value) => handleInputChange('experience_level', value)}>
                        <SelectTrigger className="bg-[var(--obsidian)] border-[var(--neural-green)]/40 text-white">
                          <SelectValue placeholder="Select experience level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="beginner">Beginner</SelectItem>
                          <SelectItem value="intermediate">Intermediate</SelectItem>
                          <SelectItem value="advanced">Advanced</SelectItem>
                          <SelectItem value="expert">Expert</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Expected Timeline</label>
                      <Select value={formData.timeline} onValueChange={(value) => handleInputChange('timeline', value)}>
                        <SelectTrigger className="bg-[var(--obsidian)] border-[var(--neural-green)]/40 text-white">
                          <SelectValue placeholder="When do you need this?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="immediately">Immediately</SelectItem>
                          <SelectItem value="1-3months">1-3 months</SelectItem>
                          <SelectItem value="3-6months">3-6 months</SelectItem>
                          <SelectItem value="6+months">6+ months</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Interests */}
              <Card className="bg-[var(--carbon-black)] border-[var(--neural-green)]/20">
                <CardHeader>
                  <CardTitle className="text-[var(--neural-green)]">Areas of Interest</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-3">
                    {interests.map((interest) => (
                      <div
                        key={interest.id}
                        className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all duration-300 ${
                          formData.interests.includes(interest.id)
                            ? 'bg-[var(--neural-green)]/20 border border-[var(--neural-green)]'
                            : 'bg-[var(--obsidian)] border border-transparent hover:border-[var(--neural-green)]/50'
                        }`}
                        onClick={() => handleInterestToggle(interest.id)}
                      >
                        <Checkbox
                          checked={formData.interests.includes(interest.id)}
                          onChange={() => {}}
                          className="border-[var(--neural-green)]"
                        />
                        <interest.icon className="w-5 h-5 text-[var(--neural-green)]" />
                        <span className="text-white font-medium">{interest.label}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Submit */}
              <div className="flex items-center gap-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="newsletter"
                    checked={formData.newsletter}
                    onCheckedChange={(checked) => handleInputChange('newsletter', checked)}
                    className="border-[var(--neural-green)]"
                  />
                  <label htmlFor="newsletter" className="text-sm text-[var(--green-tint)]">
                    Subscribe to NovaSync updates and newsletter
                  </label>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting || !formData.full_name || !formData.email}
                className="w-full bg-[var(--neural-green)] text-black hover:bg-[var(--electric-lime)] text-lg py-6 font-semibold"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin w-5 h-5 mr-3 border-2 border-black border-t-transparent rounded-full" />
                    Joining the Matrix...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-3" />
                    Enter the Matrix
                  </>
                )}
              </Button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}