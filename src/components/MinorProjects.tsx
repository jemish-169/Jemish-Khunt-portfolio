
import { useState } from 'react';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { minorProjects } from '@/data/projectsData';

const MinorProjects = () => {
  const [showAll, setShowAll] = useState(false);
  
  const visibleProjects = showAll ? minorProjects : minorProjects.slice(0, 3);

  return (
    <section id="minor-projects" className="py-20 bg-white">
      <div className="section-padding">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center">
          More <span className="text-android-green">Projects</span>
        </h2>
        <div className="w-24 h-1 bg-android-green mx-auto mb-6 rounded-full"></div>
        <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
          Additional projects I've built to explore various technologies and domains in mobile development.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleProjects.map((project) => (
            <Dialog key={project.title}>
              <div
                className="animate-on-scroll bg-gray-50 rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md hover:border-android-green/30 transition-all duration-300"
              >
                <div className="p-5 min-w-0">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="min-w-0 h-14 line-clamp-2 text-xl leading-7 font-bold text-android-dark">{project.title}</h3>
                    <div className="flex shrink-0 space-x-2">
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-android-green transition-colors"
                          aria-label="GitHub"
                        >
                          <Github className="w-5 h-5" />
                        </a>
                      )}
                      {(project.links.demo || project.links.playstore) && (
                        <a
                          href={project.links.demo || project.links.playstore}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-android-green transition-colors"
                          aria-label={project.links.demo ? "Live demo" : "Google Play"}
                        >
                          <ExternalLink className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 overflow-hidden my-3">
                    {project.techStack.slice(0, 3).map((tech, idx) => (
                      <span
                        key={idx}
                        className="bg-android-green/10 text-android-dark px-2 py-1 rounded-full text-xs whitespace-nowrap"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs whitespace-nowrap">
                        +{project.techStack.length - 3}
                      </span>
                    )}
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 truncate">
                    {project.description[0]}
                  </p>
                  
                  <DialogTrigger asChild>
                  
                  <button type="button"
                    className="text-sm flex items-center text-android-green font-medium hover:underline"
                  >
                    View details
                    <ArrowRight className="ml-1 w-4 h-4" />
                  </button>
                  </DialogTrigger>
                </div>
              </div>
              <DialogContent className="w-[calc(100%_-_2rem)] max-w-2xl max-h-[90dvh] overflow-y-auto rounded-lg" aria-describedby={undefined}>
                <DialogTitle className="pr-8 text-2xl font-bold leading-tight text-android-dark">{project.title}</DialogTitle>
                <div className="mb-5 flex flex-wrap gap-2">
                  {project.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="bg-android-green/10 text-android-dark px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <h4 className="font-semibold text-lg mb-2">Overview:</h4>
                <ul className="list-disc pl-5 mb-5">
                  {project.description.map((desc, idx) => (
                    <li key={idx} className="text-gray-700 mb-2">{desc}</li>
                  ))}
                </ul>
                
                <div className="flex flex-wrap gap-3">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      <Github className="w-5 h-5 mr-2" />
                      View code
                    </a>
                  )}
                  {(project.links.demo || project.links.playstore) && (
                    <a
                      href={project.links.demo || project.links.playstore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center bg-android-green text-white px-4 py-2 rounded-lg hover:bg-android-green/90 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5 mr-2" />
                      {project.links.demo ? "View web app" : "View on Google Play"}
                    </a>
                  )}
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
        
        {minorProjects.length > 3 && (
          <div className="flex justify-center mt-10">
            <Button
              onClick={() => setShowAll(!showAll)}
              variant="outline"
              className="border-android-green text-android-green hover:bg-android-green/5"
            >
              {showAll ? "Show Less" : `View All (${minorProjects.length})`}
            </Button>
          </div>
        )}
        
      </div>
    </section>
  );
};

export default MinorProjects;
