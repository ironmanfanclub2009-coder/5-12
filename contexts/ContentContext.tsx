
import React, { createContext, useContext, useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

// Updated Project URL (kubkkdgkklmlmdxpusqa)
const SUPABASE_URL = 'https://kubkkdgkklmlmdxpusqa.supabase.co';
// User provided Publishable Key
const SUPABASE_KEY = 'sb_publishable_CDhRI0lDwy_8NCkd7sunMw_kuh72-Ft';

// Default content structure
export const defaultContent = {
  logo: "https://ik.imagekit.io/98jduiccr/craiyon_115508_image.png",
  hero: {
    badge: "🚀 THE NOBEL PRIZE FOR STUDENTS",
    title: "Leading a Generation to Change the World",
    subtitle: "Join the Hult Prize at University of Rajshahi 2025 on-campus program and turn your idea into a startup.",
    ctaRegister: "Register Your Team",
    ctaLearn: "Learn More",
    heroImage: "https://ik.imagekit.io/98jduiccr/filters_quality(70).webp"
  },
  committee: {
    title: "Organizing Committee",
    year: "2025-2026"
  },
  homeFeatures: [
    { title: "Launch a Startup", desc: "Transform your idea into a real business with mentorship and support from industry experts.", icon: "Lightbulb", color: "pink" },
    { title: "Global Network", desc: "Connect with changemakers from around the world and become part of the global Hult Prize community.", icon: "Globe", color: "purple" },
    { title: "$1M Prize", desc: "Compete for the chance to win $1,000,000 in seed capital to scale your social enterprise.", icon: "Rocket", color: "black" }
  ],
  timeline: [
    { date: "Oct 20, 2024", title: "Registration Opens", desc: "Form your teams of 2-3 students and register." },
    { date: "Nov 15, 2024", title: "Registration Closes", desc: "Last day to submit your team details." },
    { date: "Dec 01, 2024", title: "On-Campus Finals", desc: "Pitch your idea to judges at University of Rajshahi." }
  ],
  about: {
    mission: "The Hult Prize challenges young people to solve the world's most pressing issues through social entrepreneurship. Every year, one winning team receives $1M USD in seed capital to launch their startup.",
    vision: "To create a world where young people are the leaders of change, building sustainable businesses that impact millions of lives.",
    campusProgram: "At University of Rajshahi, we bring this global movement to our campus, providing training, mentorship, and a platform for students to showcase their innovative ideas."
  },
  howItWorks: [
    { title: "Qualifiers", desc: "Teams compete in On-Campus programs to advance to the next round. This is where your journey begins.", step: "01", image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1000" },
    { title: "Regionals", desc: "Winners from qualifiers compete in Regional Summits around the world, pitching against the best student entrepreneurs.", step: "02", image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=1000" },
    { title: "Accelerator", desc: "Top teams join the Global Accelerator in London/Boston for mentorship, refining their business models.", step: "03", image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1000" },
    { title: "Global Finals", desc: "6 Finalists pitch for $1M USD at the United Nations HQ in front of world leaders.", step: "04", image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=1000" }
  ],
  team: [
    {
      name: "Nishan Rahman",
      role: "Campus Director",
      category: "Board of Director",
      order: 1, 
      image: "https://ik.imagekit.io/98jduiccr/Team/profile-photo-DeDj5D89-Bangladesh(Passport)(4x5cm).jpg?updatedAt=1764485535676",
      bio: "Passionate about technology and social impact.",
      facebook: "",
      linkedin: "",
      website: "",
      email: "",
      phone: ""
    }
  ], 
  activities: [
    { 
      title: "Orientation Session", 
      date: "Nov 10, 2025", 
      description: "Welcoming the new cohort of changemakers.", 
      image: "",
      location: "Senate Bhaban",
      time: "10:00 AM",
      organizer: "Hult Prize RU",
      status: "Upcoming"
    }
  ],
  results: [],
  events: [], 
  photographyContest: {
    title: "HULT FRAME FEST 2025–2026 : From Shutter to Story",
    description: "Capture how a single frame can narrate inspiration, emotion, impact, and change.",
    deadline: "04.12.2025",
    googleFormLink: "https://forms.gle/8WgabsaUKkTXMJQX9",
    image: "" 
  },
  footer: {
    text: "Leading a generation to change the world. The official Hult Prize On-Campus program at University of Rajshahi.",
    email: "hultprize.ru2026@gmail.com",
    facebook: "https://www.facebook.com/hultprize.rajshahiuniversity",
    instagram: "https://www.instagram.com/hultprize.ru/"
  },
  config: {
    hiddenMenus: [],
    googleDriveScript: "",
    menuLabels: {
      '/': 'Home',
      '/events': 'Events',
      '/activities': 'Activities',
      '/how-it-works': 'How it Works',
      '/team': 'Team',
      '/about': 'About',
      '/results': 'Results'
    }
  }
};

const ContentContext = createContext<any>(null);

export const ContentProvider = ({ children }: any) => {
  const [content, setContent] = useState(defaultContent);
  const [supabaseClient, setSupabaseClient] = useState<any>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize Supabase from hardcoded credentials
  useEffect(() => {
    const initSupabase = async () => {
      try {
        if (SUPABASE_URL && SUPABASE_KEY) {
          const client = createClient(SUPABASE_URL, SUPABASE_KEY);
          setSupabaseClient(client);
          
          // Fetch initial content
          const { data, error } = await client
            .from('site_content')
            .select('data')
            .eq('id', 1)
            .single();

          if (error) {
            console.warn("Supabase Fetch Error (Content):", error.message);
          } else if (data && data.data) {
            // Merge remote data with default structure
            const merged = {
                ...defaultContent,
                ...data.data,
                hero: { ...defaultContent.hero, ...data.data.hero },
                committee: { ...defaultContent.committee, ...data.data.committee },
                homeFeatures: data.data.homeFeatures || defaultContent.homeFeatures,
                team: Array.isArray(data.data.team) ? data.data.team : defaultContent.team,
                activities: data.data.activities || [],
                howItWorks: data.data.howItWorks || defaultContent.howItWorks,
                results: data.data.results || [],
                events: data.data.events || [],
                photographyContest: { ...defaultContent.photographyContest, ...data.data.photographyContest },
                footer: { ...defaultContent.footer, ...data.data.footer },
                config: { 
                  ...defaultContent.config, 
                  ...data.data.config,
                  // Ensure menuLabels object is merged correctly
                  menuLabels: { ...defaultContent.config.menuLabels, ...data.data.config?.menuLabels }
                }
            };
            setContent(merged);
            setIsConnected(true);
          }
        }
      } catch (e) {
        console.error("Supabase Initialization Failed", e);
      } finally {
        setIsLoading(false);
      }
    };

    initSupabase();
  }, []);

  const saveCredentials = (key: string) => {
    window.location.reload(); 
  };

  const updateContent = async (newContent: any): Promise<boolean> => {
    setContent(newContent);

    if (supabaseClient) {
      try {
        const { error } = await supabaseClient
          .from('site_content')
          .upsert({ id: 1, data: newContent });

        if (error) {
          console.error("Supabase Save Error:", error.message);
          return false;
        }
        console.log("Saved to Supabase successfully");
        return true;
      } catch (e) {
        console.error("Unexpected error saving to Supabase", e);
        return false;
      }
    } else {
      console.warn("No Supabase client connected. Content updated locally only.");
      return false;
    }
  };

  const resetContent = () => {
    setContent(defaultContent);
    if (supabaseClient) {
      updateContent(defaultContent);
    }
  };

  if (isLoading) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#E4007C]"></div>
        </div>
    );
  }

  return (
    <ContentContext.Provider value={{ 
      content, 
      updateContent, 
      resetContent, 
      saveCredentials,
      isConnected,
      isLoading,
      supabaseClient, 
      supabaseUrl: SUPABASE_URL 
    }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => useContext(ContentContext);
