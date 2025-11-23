import React from 'react';
import type { Template } from '@gati/types';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Download, Star } from 'lucide-react';
import { cn } from '@gati/utils';

export interface TemplateCardProps {
  template: Template;
  onClick?: () => void;
  className?: string;
}

export const TemplateCard: React.FC<TemplateCardProps> = ({ template, onClick, className }) => {
  return (
    <Card
      hover
      clickable={!!onClick}
      onClick={onClick}
      className={cn('group', className)}
    >
      <div className="flex items-start gap-16">
        <div className="text-4xl">{template.icon || '📋'}</div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-12 mb-8">
            <h3 className="text-h3 font-semibold text-neutral-900 mb-4 group-hover:text-gati-primary transition-colors">
              {template.name}
            </h3>
          </div>
          
          <p className="text-caption text-neutral-600 mb-8">
            by {template.author} • v{template.version}
          </p>
          
          <p className="text-body-sm text-neutral-900 mb-12 line-clamp-2">
            {template.description}
          </p>
          
          {/* Tech Stack */}
          <div className="mb-12">
            <p className="text-caption text-neutral-600 mb-8">Tech Stack:</p>
            <div className="flex flex-wrap gap-8">
              {template.techStack.map(tech => (
                <Badge key={tech} variant="info">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
          
          <div className="flex flex-wrap gap-8 mb-12">
            {template.tags.slice(0, 3).map(tag => (
              <Badge key={tag} variant="default">
                {tag}
              </Badge>
            ))}
          </div>
          
          <div className="flex items-center gap-24 text-caption text-neutral-600">
            <div className="flex items-center gap-4">
              <Download size={14} />
              <span>{template.downloads.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-4">
              <Star size={14} fill="currentColor" />
              <span>{template.rating.toFixed(1)}</span>
            </div>
            <div>{template.requiredModules.length} modules</div>
          </div>
        </div>
      </div>
    </Card>
  );
};
