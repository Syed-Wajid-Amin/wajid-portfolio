// Small line icons, drawn for this site on a 24px grid.
const d = {
  user: 'M12 12.2a4.2 4.2 0 1 0 0-8.4 4.2 4.2 0 0 0 0 8.4ZM4.4 20.4c.9-3.6 3.9-5.4 7.6-5.4s6.700 1.800 7.600 5.400',
  code: 'm8.500 7.500-5 4.500 5 4.500m7-9 5 4.500-5 4.500M13.600 5l-3.200 14',
  window: 'M3.500 5.500h17v13h-17zM3.500 9.500h17M6.500 7.500h.01M9 7.500h.01',
  file: 'M6 3.500h8l4 4v13H6zM14 3.500v4h4M9 12h6M9 16h6',
  clock: 'M12 20.500a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17ZM12 7.500V12l3.200 2',
  down: 'M7 7l10 10M17 8.500V17H8.500', out: 'M7 17 17 7M8.500 7H17v8.500', next: 'M4.500 12h15M13 5.500l6.500 6.500-6.500 6.500',
  chat: 'M4 5.500h16v11h-8.500L7 20v-3.500H4z', pause: 'M8.500 5.500v13M15.500 5.500v13', play: 'M8 5.500v13l10.500-6.500z',
  wa: 'M4 20l1.200-4A8.300 8.300 0 1 1 8.300 19zM9 8.300c-.6 2.800 3.200 6.600 6.300 6.300l.5-1.700-2-1-1 .9c-.8-.4-1.500-1.100-1.900-1.900l.9-1-1-2z',
  mail: 'M3.500 6h17v12h-17zM3.500 7l8.500 6.500L20.500 7'
};
export default function Icon({ n }) {
  return <svg className="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d[n]} /></svg>;
}
