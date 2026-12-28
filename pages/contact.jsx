import { useState, useRef, useEffect } from "react";
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const formRef = useRef(null);

  useEffect(() => {
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (publicKey) {
      emailjs.init(publicKey);
    }
  }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = e => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const userTemplateId = process.env.NEXT_PUBLIC_EMAILJS_USER_TEMPLATE_ID;
    const adminTemplateId = process.env.NEXT_PUBLIC_EMAILJS_ADMIN_TEMPLATE_ID;

    if (!serviceId || !userTemplateId || !adminTemplateId) {
      setError("Email service is not configured. Please try again later.");
      setIsLoading(false);
      return;
    }

    // Send email using EmailJS - Send to both user and your email
    const sendToUser = emailjs.send(
      serviceId,
      userTemplateId,
      {
        from_name: form.name,
        from_email: form.email,
        to_name: 'Heal_Connect',
        to_email: form.email, // Send confirmation to user
        message: form.message,
        user_email: form.email,
      }
    );

    // Send a copy to your email (connectheal84@gmail.com)
    const sendToAdmin = emailjs.send(
      serviceId,
      adminTemplateId, // You might want to create a different template for admin copies
      {
    from_name: form.name,
    from_email: form.email,
    to_name: 'Heal_Connect Admin',
    to_email: 'connectheal84@gmail.com', // Hard-coded to your email
    message: form.message,
    user_email: form.email, // not used in this template
    subject: `New message from ${form.name} (${form.email})`
  }
    );

    // Wait for both emails to be sent
    Promise.all([sendToUser, sendToAdmin])
      .then((responses) => {
        console.log('Emails sent successfully!', responses);
        setSubmitted(true);
        setIsLoading(false);
        setForm({ name: "", email: "", message: "" });
        
        setTimeout(() => setSubmitted(false), 3000);
      })
      .catch((err) => {
        console.error('Error sending email:', err);
        setError("Failed to send message. Please try again later.");
        setIsLoading(false);
      });
  };

  // Rest of your component remains the same...
  // Add floating particles effect
  useEffect(() => {
    const createParticle = () => {
      const particle = document.createElement('div');
      particle.style.position = 'absolute';
      particle.style.width = `${Math.random() * 6 + 2}px`;
      particle.style.height = particle.style.width;
      particle.style.background = 'rgba(106, 17, 203, 0.15)';
      particle.style.borderRadius = '50%';
      particle.style.top = `${Math.random() * 100}vh`;
      particle.style.left = `${Math.random() * 100}vw`;
      particle.style.zIndex = '0';
      document.getElementById('contact-container').appendChild(particle);
      
      const animation = particle.animate([
        { transform: 'translateY(0px)', opacity: 0.8 },
        { transform: `translateY(${Math.random() * 100 - 50}px) translateX(${Math.random() * 60 - 30}px)`, opacity: 0.2 }
      ], {
        duration: Math.random() * 6000 + 4000,
        iterations: Infinity
      });
      
      return particle;
    };
    
    const particles = Array.from({ length: 15 }, createParticle);
    
    return () => {
      particles.forEach(particle => particle.remove());
    };
  }, []);

  return (
    <div id="contact-container" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(circle at 60% 40%, #e0eafc 0%, #cfdef3 100%)',
      fontFamily: 'Segoe UI, Roboto, Arial, sans-serif',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Animated background blobs */}
      <div style={{
        position: 'absolute',
        top: '-120px',
        left: '-120px',
        width: 300,
        height: 300,
        background: 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)',
        borderRadius: '50%',
        filter: 'blur(60px)',
        opacity: 0.25,
        zIndex: 0,
        animation: 'float1 8s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-100px',
        right: '-100px',
        width: 220,
        height: 220,
        background: 'linear-gradient(135deg, #43cea2 0%, #185a9d 100%)',
        borderRadius: '50%',
        filter: 'blur(40px)',
        opacity: 0.18,
        zIndex: 0,
        animation: 'float2 10s ease-in-out infinite',
      }} />
      
      {/* Central content */}
      <div style={{
        background: 'rgba(255,255,255,0.98)',
        borderRadius: 28,
        boxShadow: '0 20px 50px rgba(30,60,114,0.2)',
        padding: '48px 36px',
        maxWidth: 480,
        width: '100%',
        textAlign: 'center',
        border: '1px solid rgba(227, 232, 240, 0.8)',
        zIndex: 1,
        position: 'relative',
        overflow: 'hidden',
        backdropFilter: 'blur(10px)',
      }}>
        {/* Decorative elements */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          background: 'linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)',
        }} />
        
        <h2 style={{
          fontSize: '2.4rem',
          fontWeight: 900,
          marginBottom: 28,
          color: '#1e3c72',
          letterSpacing: 0.5,
          background: 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          textShadow: '0 2px 8px rgba(207, 222, 243, 0.5)',
        }}>
          Contact Us
        </h2>
        
        <p style={{
          color: '#5a67d8',
          marginBottom: 32,
          fontSize: 16,
          fontWeight: 500,
        }}>
          We're here to help and answer any questions you might have.
        </p>
        
        <div style={{ marginBottom: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <ContactItem 
            icon="📧" 
            color="#1976d2" 
            label="Email" 
            value="connectheal84@gmail.com" 
            link="mailto:connectheal84@gmail.com" 
          />
          <ContactItem 
            icon="📞" 
            color="#388e3c" 
            label="Phone" 
            value="+91 12345 67890" 
            link="tel:+911234567890" 
          />
          <ContactItem 
            icon={<WhatsAppIcon />} 
            color="#25d366" 
            label="WhatsApp" 
            value="+91 98765 43210" 
            link="https://wa.me/919876543210" 
          />
          <ContactItem 
            icon="🆘" 
            color="#ff9800" 
            label="Service Helpline" 
            value="1800-200-3000" 
            link="tel:18002003000" 
          />
        </div>
        
        <form ref={formRef} onSubmit={handleSubmit} style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
              disabled={isLoading}
              style={{
                padding: '16px 18px',
                borderRadius: 12,
                border: error ? '1px solid #e53e3e' : '1px solid #dbeafe',
                fontSize: 16,
                outline: 'none',
                background: '#f8fafc',
                transition: 'all 0.3s ease',
                width: '100%',
                boxSizing: 'border-box',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#6a11cb';
                e.target.style.boxShadow = '0 0 0 3px rgba(106, 17, 203, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = error ? '#e53e3e' : '#dbeafe';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>
          
          <div style={{ position: 'relative' }}>
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
              disabled={isLoading}
              style={{
                padding: '16px 18px',
                borderRadius: 12,
                border: error ? '1px solid #e53e3e' : '1px solid #dbeafe',
                fontSize: 16,
                outline: 'none',
                background: 'rgba(248, 250, 252, 0.8)',
                transition: 'all 0.3s ease',
                width: '100%',
                boxSizing: 'border-box',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#6a11cb';
                e.target.style.boxShadow = '0 0 0 3px rgba(106, 17, 203, 0.1)';
                e.target.style.background = '#f8fafc';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = error ? '#e53e3e' : '#dbeafe';
                e.target.style.boxShadow = 'none';
                e.target.style.background = 'rgba(248, 250, 252, 0.8)';
              }}
            />
          </div>
          
          <div style={{ position: 'relative' }}>
            <textarea
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              required
              rows={4}
              disabled={isLoading}
              style={{
                padding: '16px 18px',
                borderRadius: 12,
                border: error ? '1px solid #e53e3e' : '1px solid #dbeafe',
                fontSize: 16,
                outline: 'none',
                background: 'rgba(248, 250, 252, 0.8)',
                resize: 'vertical',
                transition: 'all 0.3s ease',
                width: '100%',
                boxSizing: 'border-box',
                minHeight: 120,
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#6a11cb';
                e.target.style.boxShadow = '0 0 0 3px rgba(106, 17, 203, 0.1)';
                e.target.style.background = '#f8fafc';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = error ? '#e53e3e' : '#dbeafe';
                e.target.style.boxShadow = 'none';
                e.target.style.background = 'rgba(248, 250, 252, 0.8)';
              }}
            />
          </div>
          
          {error && (
            <div style={{
              color: '#e53e3e',
              padding: '12px',
              borderRadius: '8px',
              backgroundColor: '#fed7d7',
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 8V12M12 16H12.01M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="#e53e3e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {error}
            </div>
          )}
          
          <button
            type="submit"
            disabled={isLoading}
            style={{
              background: isLoading 
                ? '#ccc' 
                : submitted 
                  ? '#4caf50' 
                  : 'linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)',
              color: '#fff',
              fontWeight: 700,
              fontSize: 18,
              padding: '16px 0',
              border: 'none',
              borderRadius: 12,
              boxShadow: submitted 
                ? '0 4px 16px rgba(76, 175, 80, 0.3)' 
                : '0 4px 16px rgba(106, 17, 203, 0.2)',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              marginTop: 8,
              transition: 'all 0.3s ease',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {isLoading ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{
                  width: 20,
                  height: 20,
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderTop: '2px solid white',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                  marginRight: 8
                }}></div>
                Sending...
              </div>
            ) : submitted ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg style={{ marginRight: 8 }} width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Message Sent!
              </div>
            ) : 'Send Message'}
          </button>
        </form>
        
        <div style={{ marginTop: 32, fontSize: 14, color: '#718096', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: 8 }}>
            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap='round' strokeLinejoin='round'/>
            <path d="M12 16V12" stroke="currentColor" strokeWidth="2" strokeLinecap='round' strokeLinejoin='round'/>
            <path d="M12 8H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap='round' strokeLinejoin='round'/>
          </svg>
          Messages will be sent to our support team and we will revert back to you shortly.
        </div>
      </div>
      
      <style>{`
        @keyframes float1 {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(30px) scale(1.08); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .contact-item-link:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(30,60,114,0.12) !important;
          color: #2575fc !important;
        }
      `}</style>
    </div>
  );
}

function ContactItem({ icon, color, label, value, link }) {
  return (
    <a
      href={link}
      target={link.startsWith('http') ? '_blank' : undefined}
      rel={link.startsWith('http') ? 'noopener noreferrer' : undefined}
      className="contact-item-link"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        fontWeight: 600,
        color: '#4a5568',
        fontSize: 17,
        borderRadius: 12,
        padding: '12px 16px',
        background: 'rgba(240,244,255,0.7)',
        boxShadow: '0 2px 8px rgba(30,60,114,0.06)',
        transition: 'all 0.3s ease',
        textDecoration: 'none',
      }}
    >
      <span style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        width: 36,
        height: 36,
        borderRadius: '50%',
        background: `${color}15`,
        fontSize: 18,
        color: color 
      }}>
        {icon}
      </span>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
        <span style={{ fontSize: 13, color: '#718096', fontWeight: 500 }}>{label}</span>
        <span style={{ color: '#2d3748', fontWeight: 600 }}>{value}</span>
      </div>
    </a>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.040 1.016-1.040 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.200 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.360.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335 .157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.488"/>
    </svg>
  );
}