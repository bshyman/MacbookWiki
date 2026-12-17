'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from 'fumadocs-ui/components/ui/popover';

const itemClass =
  'flex w-full flex-col items-start rounded-lg px-3 py-2 text-left text-sm hover:bg-fd-accent disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent';

export function ExportMenu({ ids, count }: { ids: string; count: number }) {
  const [open, setOpen] = useState(false);
  // Close a tick later: pulling the link or button out of the DOM mid-click
  // cancels the download.
  const closeSoon = () => setTimeout(() => setOpen(false));

  return (
    <>
      {/* Outside the popover so it's still mounted when the submit lands. Native
          POST, not fetch: the browser handles the download, and a few thousand
          ids would blow past URL limits on a GET. */}
      <form id="export-selected" method="POST" action="/records/export" onSubmit={closeSoon} hidden>
        <input type="hidden" name="ids" value={ids} />
      </form>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger className="flex items-center gap-1.5 rounded-lg border border-fd-border px-3 py-2 text-sm">
          Export CSV
          <ChevronDown className="size-4" aria-hidden />
        </PopoverTrigger>
        <PopoverContent align="end" className="min-w-[240px] p-1">
          <a href="/records/export" onClick={closeSoon} className={itemClass}>
            Export all
            <span className="text-xs text-fd-muted-foreground">Whole ledger, archived left out</span>
          </a>
          <button type="submit" form="export-selected" disabled={count === 0} className={itemClass}>
            Export selected{count > 0 && ` (${count.toLocaleString()})`}
            <span className="text-xs text-fd-muted-foreground">
              {count === 0 ? 'Tick rows in the table first' : 'Only the ticked rows'}
            </span>
          </button>
        </PopoverContent>
      </Popover>
    </>
  );
}
