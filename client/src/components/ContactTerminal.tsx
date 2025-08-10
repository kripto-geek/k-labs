import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

const ContactTerminal = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [status, setStatus] = useState('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('transmitting');
    
    // Simulate form submission
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="terminal-window">
      <div className="bg-gruvbox-gray px-4 py-2 flex items-center space-x-2 rounded-t-lg">
        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        <span className="text-sm font-mono ml-4 text-gruvbox-cream">contact_ritual.terminal</span>
      </div>
      <div className="p-8 font-mono">
        <div className="text-gruvbox-green mb-4">$ initiating_contact_protocol...</div>
        <div className="text-gruvbox-orange mb-6">Connection established ✓</div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-gruvbox-orange">TRANSMIT_MESSAGE:</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gruvbox-beige mb-2">your_name:</label>
                <Input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="bg-gruvbox-dark border-gruvbox-gray text-gruvbox-cream focus:border-gruvbox-orange"
                  placeholder="Enter designation..."
                  required
                />
              </div>
              <div>
                <label className="block text-gruvbox-beige mb-2">your_email:</label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="bg-gruvbox-dark border-gruvbox-gray text-gruvbox-cream focus:border-gruvbox-orange"
                  placeholder="neural@link.net"
                  required
                />
              </div>
              <div>
                <label className="block text-gruvbox-beige mb-2">message_body:</label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="bg-gruvbox-dark border-gruvbox-gray text-gruvbox-cream focus:border-gruvbox-orange resize-none"
                  placeholder="// Your vision goes here..."
                  required
                />
              </div>
              <Button
                type="submit"
                disabled={status === 'transmitting'}
                className="w-full bg-gruvbox-orange hover:bg-gruvbox-orange-dark text-gruvbox-dark font-semibold"
              >
                {status === 'transmitting' ? 'TRANSMITTING...' : 'EXECUTE_TRANSMISSION()'}
              </Button>
            </form>
            
            {status === 'success' && (
              <div className="mt-4 text-gruvbox-green">
                ✓ Message transmitted successfully
              </div>
            )}
          </div>
          
          <div>
            <h3 className="text-2xl font-bold mb-4 text-gruvbox-orange">DIRECT_CHANNELS:</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Github className="text-gruvbox-green" size={20} />
                <span className="text-gruvbox-cream">github.com/klabs</span>
              </div>
              <div className="flex items-center space-x-3">
                <Linkedin className="text-gruvbox-green" size={20} />
                <span className="text-gruvbox-cream">linkedin.com/in/klabs</span>
              </div>
              <div className="flex items-center space-x-3">
                <Twitter className="text-gruvbox-green" size={20} />
                <span className="text-gruvbox-cream">@klabs_dev</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-gruvbox-green" size={20} />
                <span className="text-gruvbox-cream">hello@klabs.dev</span>
              </div>
            </div>
            
            <div className="mt-8">
              <div className="text-gruvbox-beige mb-2">system_status:</div>
              <div className="text-gruvbox-green">● ONLINE - Ready for collaboration</div>
              <div className="text-gruvbox-green">● CREATIVE_MODE - Enabled</div>
              <div className="text-gruvbox-green">● COFFEE_LEVEL - Optimal</div>
            </div>
          </div>
        </div>
        
        <div className="mt-6 text-center text-gruvbox-beige">
          <span className="animate-terminal-cursor">▊</span> Awaiting your command...
        </div>
      </div>
    </div>
  );
};

export default ContactTerminal;
