import React from 'react';
import type { Plugin } from '@gati/types';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Download, Star } from 'lucide-react';
import { cn } from '@gati/utils';

export interface PluginCardProps {
  plugin: Plugin;
  onClick?: () => void;
  className?: string;
}

export const PluginCard: React.FC<PluginCardProps> = ({ plugin, onClick, className }) => {
  const statusVariant = {
    connected: 'success' as const,
    disconnected: 'default' as const,
    error: 'error' as const,
  };
  
  return (
    <Card
      hover
      clickable={!!onClick}
      onClick={onClick}
      className={cn('group', className)}
    >
      <div className="flex items-start gap-16">
        <div className="text-4xl">{plugin.icon || '🔌'}</div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-12 mb-8">
            <div className="flex-1">
              <h3 className="text-h3 font-semibold text-neutral-900 mb-4 group-hover:text-gati-primary transition-colors">
                {plugin.name}
              </h3>
              <p className="text-caption text-neutral-600">
                by {plugin.author} • v{plugin.version}
              </p>
            </div>
            {plugin.integrationStatus && (
              <Badge variant={statusVariant[plugin.integrationStatus]}>
                {plugin.integrationStatus}
              </Badge>
            )}
          </div>
          
          <p className="text-body-sm text-neutral-900 mb-12 line-clamp-2">
            {plugin.description}
          </p>
          
          <div className="flex flex-wrap gap-8 mb-12">
            {plugin.tags.slice(0, 3).map(tag => (
              <Badge key={tag} variant="default">
                {tag}
              </Badge>
            ))}
          </div>
          
          <div className="flex items-center gap-24 text-caption text-neutral-600">
            <div className="flex items-center gap-4">
              <Download size={14} />
              <span>{plugin.downloads.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-4">
              <Star size={14} fill="currentColor" />
              <span>{plugin.rating.toFixed(1)}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
