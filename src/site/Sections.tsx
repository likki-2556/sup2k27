import { useContext, useRef, useState, type CSSProperties } from 'react';
import { COMMITTEE, SCHOOLS } from '../data/festival';
import { useGo, siteHref } from './nav';
import '../home/home.css';
import './competitionGrid.css';
import EventDetails from '../components/EventDetails';
import { navContext } from '../navigationContext';
import { POSTER_CENTRAL_EVENTS } from '../data/posterCentralEvents';
import { groupByEventType } from '../data/eventTypes';
import { DOCUMENT_EVENT_GROUPS, filterEventGroups } from '../data/documentEvents';

export function CentralEventsGrid({ compact = false, searchAll = false }: { compact?: boolean; searchAll?: boolean }) {
  const go = useGo();
  const { goToPage } = useContext(navContext);
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<{ event: (typeof DOCUMENT_EVENT_GROUPS)[number]['events'][number]['event']; registrationHref: string } | null>(null);
  const [query, setQuery] = useState('');
  const openEvent = (entry: NonNullable<typeof selected>) => { setSelected(entry); dialog.current?.showModal(); };
  const grouped = !compact || (searchAll && Boolean(query.trim()));
  const displayedGroups = grouped ? DOCUMENT_EVENT_GROUPS : [{ id: 'central', name: 'Central events', kanji: '祭', events: POSTER_CENTRAL_EVENTS }];
  const groups = filterEventGroups(displayedGroups, query);
  const hasGroupHeading = grouped || searchAll;
  const TypeHeading = hasGroupHeading ? 'h4' : 'h3';
  const CardTitle = hasGroupHeading ? 'h5' : 'h4';
  const card = (entry: NonNullable<typeof selected>, group: (typeof DOCUMENT_EVENT_GROUPS)[number]) => {
    const { event: e, registrationHref: href } = entry;
    return <li key={e.id}>
      <a className="frame ce-card" href={siteHref(href)} aria-haspopup="dialog" onClick={event => {
        if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) { event.preventDefault(); openEvent(entry); }
        else go(href)(event);
      }}>
        <span className="kanji ce-kanji" aria-hidden="true">{group.kanji}</span>
        <CardTitle className="h-md">{e.name}</CardTitle>
        <p>{e.about}</p>
        <span className="ce-go">Rules &amp; details <span aria-hidden="true">→</span></span>
      </a>
    </li>;
  };
  return (
    <>
    <label className="ce-search sc-search"><span className="fineprint">{compact && !searchAll ? 'Find a central event' : 'Find an event'}</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={compact && !searchAll ? "Search central events" : "Search event names, schools or departments"} /></label>
    {groups.map(({ group, entries }) => (
      <div className={grouped ? 'ce-group' : undefined} key={group.id}>
        {hasGroupHeading && <h3 className="h-md ce-group-title">{group.name}</h3>}
        {groupByEventType(entries, entry => entry.event).map(type => (
          <section className="event-type-group" key={type.id} data-event-type={type.id}>
            <TypeHeading className="event-type-title">{type.label}</TypeHeading>
            <ul className={grouped ? 'ce-grid' : 'ce-grid ce-grid-compact'}>
              {type.items.map(entry => card(entry, group))}
            </ul>
          </section>
        ))}
      </div>
    ))}
    {!groups.length && <p role="status">No events match “{query}”. {compact && !searchAll ? 'Try another central event name.' : 'Try another name or department.'}</p>}
    <dialog ref={dialog} className="sc-dialog" aria-label={selected ? `${selected.event.name} rules and details` : 'Event rules and details'} onClose={() => setSelected(null)} onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
      {selected && <div className="sc-dialog-in sc-central-details">
        <header className="sc-dialog-head"><div><span className="eyebrow">Festival competition</span><h2 className="h-lg">{selected.event.name}</h2></div><button className="sc-close" onClick={() => dialog.current?.close()} aria-label="Close">×</button></header>
        <EventDetails event={selected.event} onRegister={() => { dialog.current?.close(); goToPage?.(selected.registrationHref); }} />
      </div>}
    </dialog>
    </>
  );
}

/** The five gold medallions in a poster-style wave. `anchorFrom` feeds the dragon path. */
export function SchoolsPath({ anchorFrom }: { anchorFrom: number }) {
  const go = useGo();
  return (
    <ol className="sch-path">
      {SCHOOLS.map((s, i) => (
        <li key={s.id} style={{ '--i': i } as CSSProperties}>
          <a className="medallion" href={siteHref(s.route)} onClick={go(s.route)} data-dragon={anchorFrom + i}>
            <span className="kanji" aria-hidden="true">{s.kanji}</span>
            <small>School of</small>
            <b>{s.name}</b>
          </a>
        </li>
      ))}
    </ol>
  );
}

/** Patrons and organising committee. */
export function Committee({ anchor }: { anchor?: number }) {
  return (
    <div className="cm">
        <div className="cm-chief" data-dragon={anchor}>
          <span className="tag">Chief Patron</span>
          <p className="cm-name">{COMMITTEE.chiefPatron.name}</p>
          <p className="cm-role">{COMMITTEE.chiefPatron.role}</p>
        </div>
        <div className="cm-block">
          <span className="tag">Patrons</span>
          <ul className="cm-grid four">
            {COMMITTEE.patrons.map(p => <li key={p.name}><p className="cm-name">{p.name}</p><p className="cm-role">{p.role}</p></li>)}
          </ul>
        </div>
        <div className="cm-block">
          <span className="tag">Co-Patrons</span>
          <ul className="cm-grid four">
            {COMMITTEE.coPatrons.map(p => <li key={p.name}><p className="cm-name">{p.name}</p><p className="cm-role">{p.role}</p></li>)}
          </ul>
        </div>
        <div className="cm-split">
          <div className="cm-block cm-conveners">
            <div>
              <span className="tag">Convenor</span>
              <p className="cm-name">{COMMITTEE.convener.name}</p><p className="cm-role">{COMMITTEE.convener.role}</p>
            </div>
            <div>
              <span className="tag">Co-Convenor</span>
              <p className="cm-name">{COMMITTEE.coConvener.name}</p><p className="cm-role">{COMMITTEE.coConvener.role}</p>
            </div>
          </div>
          <div className="cm-block">
            <span className="tag">Central Coordinators</span>
            <ul className="cm-grid">
              {COMMITTEE.coordinators.map(p => <li key={p.name}><p className="cm-name">{p.name}</p><p className="cm-role">{p.role}</p></li>)}
            </ul>
          </div>
        </div>
    </div>
  );
}
