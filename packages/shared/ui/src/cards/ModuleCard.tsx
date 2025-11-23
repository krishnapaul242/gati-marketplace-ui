import React from 'react';
import type { Module } from '@gati/types';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Download, Star } from 'lucide-react';
import { cn } from '@gati/utils';

export interface ModuleCardProps {
  module: Module;
  onClick?: () => void;
  className?: string;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({ module, onClick, className }) => {
  return (
    <Card
      hover
      clickable={!!onClick}
      onClick={onClick}
      className={cn('group', className)}
    >
      <div className="flex items-start gap-16">
        {/* Icon */}
        <div className="text-4xl">{module.icon || '📦'}</div>
        
        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-start justify-between gap-12 mb-8">
            <div className="flex-1">
              <h3 className="text-h3 font-semibold text-neutral-900 mb-4 group-hover:text-gati-primary transition-colors">
                {module.name}
              </h3>
              <p className="text-caption text-neutral-600">
                by {module.author} • v{module.version}
              </p>
            </div>
            {module.verified && (
              <Badge variant="success">✓ Verified</Badge>
            )}
          </div>
          
          {/* Description */}
          <p className="text-body-sm text-neutral-900 mb-12 line-clamp-2">
            {module.description}
          </p>
          
          {/* Tags */}
          <div className="flex flex-wrap gap-8 mb-12">
            {module.tags.slice(0, 3).map(tag => (
              <Badge key={tag} variant="default">
                {tag}
              </Badge>
            ))}
            {module.tags.length > 3 && (
              <Badge variant="default">+{module.tags.length - 3}</Badge>
            )}
          </div>
          
          {/* Stats */}
          <div className="flex items-center gap-24 text-caption text-neutral-600">
            <div className="flex items-center gap-4">
              <Download size={14} />
              <span>{module.downloads.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-4">
              <Star size={14} fill="currentColor" />
              <span>{module.rating.toFixed(1)}</span>
            </div>
            <div>{module.license}</div>
          </div>
        </div>
      </div>
    </Card>
  );
};
