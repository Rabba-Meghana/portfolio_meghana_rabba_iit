import { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";

export const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  // ✅ Handle form submission using EmailJS
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await emailjs.send(
        "service_xfodefb",        // 🔹 replace with your EmailJS Service ID
        "template_uggpx7o",       // 🔹 replace with your Template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        "LlnUttdteYfisu-pg"     // 🔹 replace with your EmailJS Public Key
      );

      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });

      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error("EmailJS Error:", error);
      toast({
        title: "Failed to send message!",
        description: "Please try again later.",
      });
    }
  };

  // ✅ Handle input change
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="min-h-screen py-20 px-6 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 metallic-text">
            Contact Me
          </h2>
          <p className="text-lg text-muted-foreground">
            I'd love to hear from you — let's connect!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* ---------- Contact Info ---------- */}
          <div className="space-y-8 slide-in-left">
            <div className="metallic-card rounded-xl p-6 hover-lift">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-accent/20 flex items-center justify-center hover:scale-110 hover:rotate-12 transition-all">
                  <Mail className="h-6 w-6 text-blue-accent" />
                </div>
                <div>
                  <div className="font-semibold">Email</div>
                  <a
                    href="mailto:meghrabba@gmail.com"
                    className="text-blue-accent hover:text-blue-light transition-colors"
                  >
                    meghrabba@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="metallic-card rounded-xl p-6 hover-lift">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-accent/20 flex items-center justify-center hover:scale-110 hover:rotate-12 transition-all">
                  <MapPin className="h-6 w-6 text-blue-accent" />
                </div>
                <div>
                  <div className="font-semibold">Location</div>
                  <div className="text-muted-foreground">Chicago, IL, USA</div>
                </div>
              </div>
            </div>
          </div>

          {/* ---------- Contact Form ---------- */}
          <div className="slide-in-right">
            <form
              onSubmit={handleSubmit}
              className="metallic-card rounded-xl p-8 space-y-6"
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold mb-2"
                >
                  Your Name *
                </label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="bg-background border-border"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold mb-2"
                >
                  Email Address *
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="bg-background border-border"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-semibold mb-2"
                >
                  Subject *
                </label>
                <Input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Project Inquiry"
                  className="bg-background border-border"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold mb-2"
                >
                  Message *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell me about your project..."
                  rows={6}
                  className="bg-background border-border resize-none"
                />
              </div>

              <Button
                type="submit"
                className="w-full metallic-gradient border border-blue-accent hover:scale-105 hover:shadow-lg hover:shadow-blue-accent/50 transition-all duration-300"
                size="lg"
              >
                <Send className="mr-2 h-5 w-5" />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
