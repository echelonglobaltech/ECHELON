import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  Building2,
  Cpu,
  CreditCard,
  Layers,
  Mail,
  Moon,
  ShieldCheck,
  Sun,
  Workflow,
} from 'lucide-react';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { JINVEXA_URL } from '@/data/platformData';

export default function CommandPalette({ open, onOpenChange, dark, onToggleTheme }) {
  const navigate = useNavigate();

  useEffect(() => {
    const down = (e) => {
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [open, onOpenChange]);

  const go = (path) => {
    onOpenChange(false);
    navigate(path);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search pages, ERP modules, Jinvexa, or actions…" />
      <CommandList>
        <CommandEmpty>No matching results found.</CommandEmpty>
        <CommandGroup heading="Pages">
          <CommandItem onSelect={() => go('/')}>
            <Layers size={15} /> Home Overview
          </CommandItem>
          <CommandItem onSelect={() => go('/platform')}>
            <Cpu size={15} /> AgentOS &amp; Platform
          </CommandItem>
          <CommandItem onSelect={() => go('/erp')}>
            <Building2 size={15} /> Echelon ERP Core
          </CommandItem>
          <CommandItem onSelect={() => go('/automations')}>
            <Workflow size={15} /> Automation Studio
          </CommandItem>
          <CommandItem onSelect={() => go('/jinvexa')}>
            <ArrowUpRight size={15} className="text-[#2D4EFF]" /> Jinvexa Learning Cloud
          </CommandItem>
          <CommandItem onSelect={() => go('/architecture')}>
            <ShieldCheck size={15} /> Security &amp; Architecture
          </CommandItem>
          <CommandItem onSelect={() => go('/pricing')}>
            <CreditCard size={15} /> Pricing &amp; ROI Calculator
          </CommandItem>
          <CommandItem onSelect={() => go('/contact')}>
            <Mail size={15} /> Book a Demo
          </CommandItem>
        </CommandGroup>
        <CommandGroup heading="Quick Actions">
          <CommandItem
            onSelect={() => {
              onOpenChange(false);
              window.open(JINVEXA_URL, '_blank', 'noopener,noreferrer');
            }}
          >
            <ArrowUpRight size={15} className="text-[#10B981]" /> Launch jinvexa.echelontech.online
          </CommandItem>
          <CommandItem
            onSelect={() => {
              onToggleTheme();
              onOpenChange(false);
            }}
          >
            {dark ? <Sun size={15} /> : <Moon size={15} />}
            Switch to {dark ? 'Light' : 'Dark'} Mode
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
