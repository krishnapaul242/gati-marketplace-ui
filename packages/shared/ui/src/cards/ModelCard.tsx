import React from 'react';
import type { Model } from '@gati/types';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Download, Star, Zap } from 'lucide-react';
import { cn } from '@gati/utils';

export interface ModelCardProps {
  model: Model;
  onClick?: () => void;
  className?: string;
}

export const ModelCard: React.FC<ModelCardProps> = ({ model, onClick, className }) => {
  return (
    <Card
      hover
      clickable={!!onClick}
      onClick={onClick}
      className={cn('group', className)}
    >
      <div className="flex items-start gap-16">
        <div className="text-4xl">{model.icon || '🤖'}</div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-12 mb-8">
            <div className="flex-1">
              <h3 className="text-h3 font-semibold text-neutral-900 mb-4 group-hover:text-gati-primary transition-colors">
                {model.name}
              </h3>
              <p className="text-caption text-neutral-600">
                by {model.author} • v{model.version}
              </p>
            </div>
            <Badge variant={model.type === 'local' ? 'info' : 'default'}>
              {model.type}
            </Badge>
          </div>
          
          <p className="text-body-sm text-neutral-900 mb-12 line-clamp-2">
            {model.description}
          </p>
          
          {/* Performance Metrics */}
          {model.performance && (
            <div className="flex items-center gap-16 mb-12 text-caption">
              {model.performance.accuracy && (
                <div className="flex items-center gap-4 text-neutral-600">
                  <Zap size={14} />
                  <span>{(model.performance.accuracy * 100).toFixed(0)}% accuracy</span>
                </div>
              )}
              {model.performance.latency && (
                <div className="text-neutral-600">
                  {model.performance.latency}ms latency
                </div>
              )}
            </div>
          )}
          
          <div className="flex flex-wrap gap-8 mb-12">
            {model.tags.slice(0, 3).map(tag => (
              <Badge key={tag} variant="default">
                {tag}
              </Badge>
            ))}
          </div>
          
          <div className="flex items-center gap-24 text-caption text-neutral-600">
            <div className="flex items-center gap-4">
              <Download size={14} />
              <span>{model.downloads.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-4">
              <Star size={14} fill="currentColor" />
              <span>{model.rating.toFixed(1)}</span>
            </div>
            {model.pricing?.perRequest && (
              <div>${model.pricing.perRequest}/req</div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};
