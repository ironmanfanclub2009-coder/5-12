
import React from 'react';
import { useContent } from '../contexts/ContentContext';
import { Users, Facebook, Linkedin, Globe, Mail, Phone } from 'lucide-react';

const Team: React.FC = () => {
  const { content } = useContent();
  const team = content.team || [];
  const committeeInfo = content.committee || { title: "Organizing Committee", year: "2025-2026" };

  // Helper to get unique categories and sort them
  const getCategories = () => {
    // Standard order for predefined categories
    const standardOrder = ["Board of Director", "Deputy Project Head", "Chief", "Deputy Chief", "Executive"];
    
    // Get all unique categories from team members
    const allCategories = Array.from(new Set(team.map((m: any) => m.category || "Executive")));
    
    // Sort categories: put standard ones first in order, then others alphabetically or by their appearance
    return allCategories.sort((a: any, b: any) => {
      const idxA = standardOrder.indexOf(a);
      const idxB = standardOrder.indexOf(b);
      
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.localeCompare(b);
    });
  };

  const categories = getCategories();

  // Helper to filter team members by segment AND SORT THEM
  const getMembersBySegment = (segmentKey: string) => {
    return team
      .filter((m: any) => (m.category || "Executive") === segmentKey)
      .sort((a: any, b: any) => (parseInt(a.order || 99) - parseInt(b.order || 99)));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 min-h-[80vh]">
      <div className="text-center mb-16 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-6 shadow-xl ring-1 ring-white/10">
           <Users size={16} className="text-[#E4007C]" />
           <span className="text-xs font-bold tracking-widest uppercase text-white shadow-black drop-shadow-md">{committeeInfo.title}</span>
        </div>
        <h1 className="text-5xl font-black text-white mb-6 drop-shadow-md tracking-tight">Hult Prize {committeeInfo.year}</h1>
        <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed font-medium">
          The dedicated individuals working behind the scenes to make the Hult Prize at University of Rajshahi a success.
        </p>
        <div className="h-1.5 w-24 bg-[#E4007C] mx-auto rounded-full mt-8"></div>
      </div>

      {!team || team.length === 0 ? (
        <div className="text-center py-20 bg-white/5 backdrop-blur-lg rounded-[2rem] border border-white/10">
          <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Users className="w-10 h-10 text-white/50" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Coming Soon</h2>
          <p className="text-white/60">The organizing committee will be announced shortly.</p>
        </div>
      ) : (
        <div className="space-y-24">
          {categories.map((category: any) => {
            const members = getMembersBySegment(category);
            if (members.length === 0) return null;

            return (
              <div key={category} className="animate-fade-in">
                <h2 className="text-3xl font-black text-white text-center mb-12 uppercase tracking-widest opacity-80 border-b border-white/10 pb-4 max-w-xs mx-auto">
                    {category}
                </h2>
                
                <div className={`grid grid-cols-1 sm:grid-cols-2 ${category === 'Executive' ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-8 justify-center`}>
                  {members.map((member: any, idx: number) => (
                    <div key={idx} className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-[2rem] text-center shadow-lg hover:-translate-y-2 transition-transform group flex flex-col items-center">
                      
                      {member.image ? (
                         <div className="w-40 h-40 mb-6 rounded-full p-1.5 bg-gradient-to-br from-[#E4007C] to-[#7A1CAC] shadow-lg group-hover:scale-105 transition-transform overflow-hidden relative">
                            <img 
                              src={member.image} 
                              alt={member.name} 
                              className="w-full h-full object-cover rounded-full bg-gray-200 border-4 border-white"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                                e.currentTarget.parentElement?.classList.add('hidden');
                                e.currentTarget.parentElement?.nextElementSibling?.classList.remove('hidden');
                              }}
                            />
                         </div>
                      ) : null}

                      {/* Fallback Icon */}
                      <div className={`w-40 h-40 bg-white/20 rounded-full mb-6 flex items-center justify-center text-white border-4 border-white/10 shadow-lg group-hover:scale-105 transition-transform ${member.image ? 'hidden' : ''}`}>
                        <Users size={48} />
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-sm">{member.name}</h3>
                      <div className="px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-pink-200 text-xs font-bold uppercase tracking-widest shadow-sm mb-4">
                        {member.role}
                      </div>

                      {member.bio && (
                        <p className="text-white/70 text-sm mb-6 leading-relaxed line-clamp-3">
                          {member.bio}
                        </p>
                      )}

                      {/* Social Media Links */}
                      <div className="flex gap-3 justify-center mt-auto">
                        {member.facebook && (
                          <a href={member.facebook} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-full hover:bg-[#1877F2] hover:text-white text-white/70 transition-colors">
                            <Facebook size={16} />
                          </a>
                        )}
                        {member.linkedin && (
                          <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-full hover:bg-[#0A66C2] hover:text-white text-white/70 transition-colors">
                            <Linkedin size={16} />
                          </a>
                        )}
                        {member.website && (
                          <a href={member.website} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-full hover:bg-[#E4007C] hover:text-white text-white/70 transition-colors">
                            <Globe size={16} />
                          </a>
                        )}
                        {member.email && (
                           <a href={`mailto:${member.email}`} className="p-2 bg-white/10 rounded-full hover:bg-orange-500 hover:text-white text-white/70 transition-colors">
                            <Mail size={16} />
                          </a>
                        )}
                        {member.phone && (
                           <a href={`tel:${member.phone}`} className="p-2 bg-white/10 rounded-full hover:bg-green-500 hover:text-white text-white/70 transition-colors">
                            <Phone size={16} />
                          </a>
                        )}
                      </div>

                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Team;
