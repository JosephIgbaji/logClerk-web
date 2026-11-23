import * as React from 'react';
import { DocsSearch } from '@/components/docs-search';
import { DocsSidebarNav } from '@/components/docs-sidebar-nav';
import { Container } from '@/components/ui/primitives';

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <Container className="py-10">
      <div className="grid gap-10 lg:grid-cols-12">
        <aside
          aria-label="Documentation sidebar"
          className="space-y-6 lg:col-span-3"
        >
          <DocsSearch />
          <DocsSidebarNav />
        </aside>

        <div className="lg:col-span-9">{children}</div>
      </div>
    </Container>
  );
}
