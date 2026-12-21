// Keep the tested release independent of future installer updates.
export const testedVersion = 'WaMover v0.1.0 for Windows';
export const supportPath = '/whatsapp-transfer-supported-data';
export const statuses = { Y: 'Supported', P: 'Partial', N: 'Not supported' };
export const products = ['WaMover', 'Competitor A', 'Competitor B'];

// Codes and optional notes follow the product order above. A missing row has no rating.
function item(id, category, name, code, notes = {}) {
  if (!/^[YPN]{3}$/.test(code)) throw new Error(`Invalid support code for ${id}`);
  return { id, category, name, code, notes: [notes.w, notes.a, notes.b] };
}

function items(toAndroid) {
  const messages = 'Messages';
  const media = 'Media and files';
  const calls = 'Calls and contacts';
  const chats = 'Chats and groups';
  const settings = 'Account and settings';
  const callNote = 'Only call records transfer. Recordings are excluded.';
  const cardNote = 'Shared cards in chats only. Your phone’s address book is separate.';
  return [
    item('text', messages, 'Text messages', 'YYY'),
    item('photos', media, 'Photos', 'YYY'),
    item('videos', media, 'Videos', 'YYY'),
    item('voice', media, 'Voice messages', 'YPP', {
      w: 'Includes the waveform.', a: 'No waveform.', b: 'No waveform.',
    }),
    toAndroid
      ? item('quoted', messages, 'Quoted replies', 'YYY')
      : item('quoted', messages, 'Quoted replies', 'YPP', {
          w: 'Includes quoted text, media such as photos, and albums.', a: 'Quoted text only.', b: 'Quoted text only.',
        }),
    item('view-once', media, 'View once photos, videos and voice messages', 'YNN', {
      w: 'Preserves the message type and status. You can’t replay content you’ve already opened.',
    }),
    item('reactions', messages, 'Emoji reactions', toAndroid ? 'YPN' : 'YNN',
      toAndroid ? { a: 'The reaction shows the wrong person.' } : {}),
    item('stickers-static', messages, 'Static stickers', 'YYY'),
    item('stickers-animated', messages, 'Animated stickers', toAndroid ? 'YNN' : 'YYN',
      toAndroid ? {} : { b: 'Stickers appear blank.' }),
    item('gif', media, 'GIFs', 'YYY'),
    item('documents', media, 'Documents and audio files', 'YYY'),
    item('media-download', media, 'Downloading missing media and files after transfer', 'YNN', {
      w: 'If you skipped a download, you may still be able to get the file if it’s available at the source.',
    }),
    item('link-preview', messages, 'Link previews', 'YNN'),
    item('calls', calls, 'Call history in the Calls tab', 'YYY', {
      w: toAndroid ? `Includes group call participants. ${callNote}` : callNote,
    }),
    item('calls-in-chat', calls, 'In-chat call history', 'YNN', { w: callNote }),
    item('groups', chats, 'Groups and members', 'YPP', toAndroid
      ? { w: 'Includes the creator.', a: 'Excludes the creator.', b: 'Excludes the creator.' }
      : { w: 'Includes you and the creator.', a: 'Includes you but excludes the creator.', b: 'Excludes you and the creator.' }),
    item('mentions', messages, '@mentions', 'YNN'),
    item('location', messages, 'Shared locations', 'YYY'),
    item('vcard', calls, 'Single contact card', 'YYY', { w: cardNote }),
    item('vcard-multi', calls, 'Multiple contact cards', 'YNN', { w: cardNote }),
    item('albums-hd', media, 'Albums and HD badges', 'YNN', {
      w: 'An HD badge doesn’t guarantee original image quality.',
    }),
    item('revoked', messages, '“Deleted for everyone” notices', 'YNY', {
      w: 'Only the deletion status remains. The original message stays deleted.',
    }),
    item('disappearing', messages, 'Disappearing messages', 'YNN', {
      w: 'Includes timers, Keep status and on/off notices. Time limits still apply and expired content stays unavailable.',
    }),
    item('disappearing-group', chats, 'Group notices for disappearing messages', 'YNN', {
      w: 'These notices don’t restore expired messages or extend timers.',
    }),
    item('thumbnails', media, 'Media thumbnails', toAndroid ? 'YNY' : 'YNN'),
    ...(toAndroid ? [item('ticks', messages, 'Check marks on sent messages', 'YNY')] : []),
    item('receipts', messages, toAndroid
      ? 'Delivery and read receipts by recipient'
      : 'Delivery, read and playback receipts by recipient', 'YNN'),
    item('video-notes', media, 'Video notes', toAndroid ? 'YPY' : 'YNY',
      toAndroid ? { a: 'Appears as a regular video.' } : {}),
    item('starred', messages, 'Starred messages', 'YNN'),
    item('archived', chats, toAndroid ? 'Archived chats' : 'Archived and hidden chats, including unread counts', 'YNN'),
    item('live-location', messages, 'Live location', toAndroid ? 'YNN' : 'YNP', {
      w: 'The entry transfers. Live sharing may stop.', b: toAndroid ? undefined : 'Becomes a static location.',
    }),
    item('own-name', settings, 'Your profile name', 'YNN'),
    ...(!toAndroid ? [item('media-gallery', media, 'Media gallery', 'YNN')] : []),
    item('system-notices', chats, 'Group and system notices (joins, departures, name and admin changes)', toAndroid ? 'NNY' : 'NYY'),
    ...(toAndroid ? [
      item('polls', chats, 'Polls', 'NYN'),
      item('events', chats, 'Events', 'NNP', { b: 'Only the event type is recognized.' }),
    ] : [
      item('broadcast', chats, 'Broadcast lists', 'NYP', { b: 'Only links to quoted messages transfer.' }),
      item('merge', chats, 'Merge with existing iPhone chat history', 'NYN', {
        w: 'The incoming history replaces existing iPhone chats. Save them separately first.',
      }),
      item('polls-events', chats, 'Polls and events', 'NNN'),
    ]),
    item('status', settings, 'Status updates (stories)', toAndroid ? 'NNY' : 'NNN'),
    item('labels', chats, 'WhatsApp and WhatsApp Business labels', toAndroid ? 'PNN' : 'NNN',
      toAndroid ? { w: 'Only user-created labels transfer. Our team hasn’t verified WhatsApp Business labels on real phones.' } : {}),
    item('channels', chats, 'Channels', 'NNN'),
    item('failed', messages, 'Messages that failed to send', 'NNN'),
    item('forwarded', messages, 'Forwarded labels', 'NNN'),
    item('pin-mute', chats, 'Pinned messages, pinned chats and mute settings', 'NNN'),
    item('aux-themes', settings, 'Profile photos, preferences, chat themes and wallpapers', 'NNN'),
  ];
}

export const directions = [
  { id: 'iphone-to-android', name: 'iPhone to Android', rows: items(true) },
  { id: 'android-to-iphone', name: 'Android to iPhone', rows: items(false) },
];

export function totals(rows, column) {
  return Object.keys(statuses).map(code => rows.filter(row => row.code[column] === code).length);
}

export function sharedRows(status) {
  return directions[0].rows.filter(({ id, code }) => code[0] === status &&
    directions[1].rows.some(other => other.id === id && other.code[0] === status));
}

export function highlights(rows, ids) {
  return ids.map(id => rows.find(row => row.id === id && row.code[0] === 'Y')).filter(Boolean);
}
