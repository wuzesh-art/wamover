// Shared by the static guide, the browser wizard and node --test.
export const issues = {
  stuck: ['Transfer stuck', 'A large media library can take time. A sleeping phone or interrupted connection can also pause a copy.', 'Check whether progress is still changing. During a live copy, keep both devices powered and the transfer screen open. Leave cables connected.'],
  invalid: ['Invalid QR code', 'The code may belong to a different session or to WhatsApp Web.', 'Use the current chat transfer code and the scanner specified for that route. Never scan a Web login or linked-device code for migration.'],
  qr: ['QR code not showing', 'The handoff may be waiting for preparation or permissions. A backup restore may never show a transfer code.', 'Check the transfer stage and camera or network prompts. WhatsApp Web cannot generate a chat transfer code.'],
  error: ['Something went wrong', 'This message alone does not identify a cause. A connection, permission or storage check may have failed.', 'Note which stage failed. Check free space and app permissions before retrying. Stop if the expected history is missing.'],
  import: ['Import failed', 'The copy may be incomplete or the verified number may differ from the source.', 'Check the source number, available storage and whether preparation finished. Keep the last good backup intact.'],
  backup: ['Backup not found', 'The account, number or backup platform may be different.', 'Check the account that made the backup, the original number and the last successful backup date. Avoid replacing it with an empty backup.'],
  ios: ['Move to iOS not working', 'Move to iOS needs the iPhone setup screen. A call or app switch can interrupt an active copy.', 'Check the setup stage first. During an active copy, leave Move to iOS open on Android until the iPhone finishes.'],
  missing: ['Missing chats or media', 'The backup may predate those messages, or media may still be downloading.', 'Compare the backup date with the missing items. Allow media to finish and check older chats before deleting anything. Missing data cannot be recreated from an incomplete copy.'],
  setup: ['New phone already set up', 'Device setup can close a setup-only copy route even while WhatsApp is still unregistered.', 'Check whether you verified your number in the destination app before considering any device reset.'],
  drive: ['Google Drive backup to iPhone', 'WhatsApp on iPhone cannot open a Google Drive backup.', 'Check for a usable Android chat history. Moving the backup file to iCloud will not convert it.'],
  business: ['WhatsApp Business transfer', 'Personal and Business transfer options differ.', 'Confirm which app created the history and check Business support before changing either installation.'],
};

const directions = { ai: 'Android → iPhone', ia: 'iPhone → Android', aa: 'Android → Android', ii: 'iPhone → iPhone' };
const yesNo = { yes: 'Yes', no: 'No' };
const cross = d => d === 'ai' || d === 'ia';
const googleOnly = a => a.direction === 'ai' && (a.source === 'drive' || a.issue === 'drive' && a.source === 'no');

export function questions(a) {
  const options = {};
  for (const [key, [label]] of Object.entries(issues)) {
    if (['drive', 'ios'].includes(key) && a.direction !== 'ai') continue;
    if (key === 'setup' && a.setup === 'no') continue;
    if (key === 'business' && a.app !== 'business') continue;
    options[key] = label;
  }
  const list = [
    ['direction', 'Which way are you moving?', directions],
    ['source', 'Can you use the old phone with the chats you need?', {
      yes: 'Yes, I can open the chats', no: 'No, I can’t use it',
      ...(a.direction === 'ai' && { drive: 'I only have a Google Drive backup' }),
    }],
    ['setup', 'Have you finished setting up the new phone?', yesNo],
    ...(a.setup === 'no' ? [] : [['registered', 'Have you verified your number in WhatsApp on the new phone?', yesNo]]),
    ['keep', 'Are there chats on the new phone you need to keep?', { yes: 'Yes or unsure', no: 'No' }],
    ['app', 'Which app holds the original chats?', { personal: 'WhatsApp Messenger', business: 'WhatsApp Business' }],
    ['issue', 'What are you trying to fix?', options],
  ];
  if (googleOnly(a)) list.push(['android', 'Can you use another compatible Android phone for recovery?', yesNo]);
  return list;
}

// A path contains only completed steps. Going back discards the last answer.
export function session(path) {
  const answers = Object.fromEntries(path);
  const steps = questions(answers);
  return { answers, step: steps[path.length], total: steps.length };
}

const help = 'https://faq.whatsapp.com/';
const cloud = '/blog/whatsapp-google-drive-icloud-backup-switch';
const guides = {
  ai: '/blog/transfer-whatsapp-android-to-iphone-after-setup',
  ia: '/blog/transfer-whatsapp-iphone-to-android-after-setup',
};
const references = {
  ai: help + '686469079565350/', ia: help + '1295296267926284/?helpref=hc_fnav',
  aa: help + '209942271778103/?cms_platform=android', ii: help + '209942271778103/?cms_platform=iphone',
};
export function diagnose(a) {
  const d = a.direction;
  const [label, cause, check] = issues[a.issue];
  const business = a.app === 'business' || a.issue === 'business';
  const live = a.source === 'yes';
  const active = a.registered === 'yes';
  const protectedFirst = a.keep === 'yes';
  const androidSource = d === 'ai' || d === 'aa';
  const protect = protectedFirst
    ? 'Stop before replacing anything. Save the destination chats and media separately and verify what you can recover. You cannot merge two histories. If both must stay in WhatsApp, do not proceed.'
    : 'Keep your last good copy. Check for new messages before replacing any data.';
  const steps = [];
  const limits = ['You cannot merge two histories. Uninstalling can delete local chats.'];
  const links = [[help, 'WhatsApp Help Center'], ['/faq', 'Transfer FAQ']];
  if (!live || a.issue === 'backup') {
    links.push([help + '618575946635920/', 'WhatsApp backup recovery']);
  }
  let route, needs;
  if (!live) {
    limits.push('Live QR, cable and WaMover transfers need a phone with the chats. Skip those steps while the source is unavailable.');
  }
  if (business) {
    route = 'Check Business support first';
    needs = 'Your original number, the Business app and a verified copy of the business history.';
    steps.push(live ? 'Keep the Business installation and its chats intact.' : 'Identify a Business backup and its account before attempting recovery.',
      'Confirm recovery options for your app and devices with WhatsApp Business support.');
    limits.push(cross(d) ? 'WhatsApp excludes Business from this cross-platform in-app transfer. WaMover Business restoration has not been verified.' : 'Personal chat transfer instructions may not apply to Business.');
    if (cross(d)) links.push([references[d], 'Official cross-platform limits']);
  } else if (!live) {
    route = 'Look for a recoverable backup';
    needs = 'The original number, matching ' + (androidSource ? 'Google Account and Android phone' : 'Apple Account and iPhone') + ' and any required encrypted backup credential.';
    steps.push('Verify the backup exists and check its date before registering again. A new registration can interrupt your current session. Avoid overwriting the backup with an empty history.');
    if (d === 'ai' && a.android === 'no') {
      route = 'Keep the Google backup intact';
      steps.push('Pause until you have access to a compatible Android phone. There is no direct Google Drive restore on iPhone.');
    } else if (protectedFirst) {
      steps.push('After protection, check recovery eligibility on a compatible ' + (androidSource ? 'Android phone' : 'iPhone') + ' with the matching account. Keep the last good backup intact.');
    } else {
      steps.push('If a valid backup exists, protect any chats on the recovery phone, then verify the same number in WhatsApp on ' + (androidSource ? 'Android' : 'iPhone') + ' and accept the matching restore when offered. Check chats and media there.');
      if (cross(d)) steps.push('Only after recovery, use the restored phone as your source and run this check again.');
    }
    limits.push('Without a usable source or backup, these methods cannot recover the history.');
  } else {
    route = cross(d) ? 'Check the in-app transfer' : 'Use WhatsApp’s same-platform options';
    needs = 'Both phones, current WhatsApp versions, the same number, power, Wi-Fi and enough storage.';
    links.push([references[d], 'WhatsApp transfer instructions']);
    if (protectedFirst) {
      steps.push('After protection, check whether WhatsApp is already active on the destination. Review the official transfer requirements before choosing which history to keep.');
      limits.push('The direct transfer starts before activation. It cannot add the old chats to an existing inbox.');
    } else if (a.setup === 'no' && !cross(d)) {
      steps.push('Finish device setup, then check WhatsApp registration. If the new phone is still unregistered, review WhatsApp Chat Transfer on the old phone first.');
    } else if (a.setup === 'no') {
      steps.push(d === 'ai'
        ? 'While still in setup, check From Android for Move to iOS if you also need SMS or photos. Choose one route. For a WhatsApp-only handoff, finish device setup without registering WhatsApp.'
        : 'If you want a cable copy, choose to copy from iPhone during setup and leave WhatsApp closed until the copy finishes. For the in-app alternative, finish device setup without activating WhatsApp.');
    } else if (active) {
      route = 'Review the active account first';
      steps.push('Check the destination backup and any messages received since it was made. Stop if you cannot safely replace them.');
      limits.push(cross(d) ? 'The direct route starts before activation. WhatsApp describes removing the destination app before a fresh attempt. Review the risks with the official guide first.' : 'The initial transfer prompt may be unavailable after registration. Check official restore options before making changes.');
    } else {
      if (a.issue === 'drive') steps.push('If the needed messages already open on Android, skip the cloud restore. Use that phone as your source.');
      steps.push(d === 'ai' ? 'For the in-app route on Android 10+ and iOS 15.5+, start Transfer to iPhone on Android before registration. Verify the same number on iPhone and scan the Android code inside WhatsApp on iPhone.'
        : d === 'ia' ? 'For the in-app route on Android 6+, start Transfer to Android on iPhone. When prepared, verify the number on Android and scan its code with the iPhone camera.'
        : 'Start WhatsApp Chat Transfer on the old phone before registration on the new one. Follow the pairing prompts, or check for a matching ' + (androidSource ? 'Google' : 'iCloud') + ' backup.');
      steps.push('Check recent and older conversations, photos and voice messages on the new phone before retiring the old one.');
    }
    if (!cross(d)) limits.push('WaMover targets cross-platform moves. Use the official same-system options here.');
    if (d === 'ai') {
      limits.push(a.setup === 'yes' ? 'Move to iOS requires returning to setup, which would erase the iPhone.' : 'Move to iOS is available only during iPhone setup. Keep the Android app open during the copy.');
      links.push(['https://support.apple.com/en-us/118670', 'Apple setup guide'], ['/blog/move-to-ios-whatsapp-not-showing', 'Move to iOS troubleshooting']);
    }
    if (d === 'ia') {
      limits.push('Android Switch or Samsung Smart Switch cable import depends on setup history. Opening WhatsApp early can block it.');
      links.push(['https://support.google.com/android/answer/14669513?co=GENIE.Platform%3DiOS&hl=en', 'Google cable transfer']);
    }
  }
  if (googleOnly(a)) {
    limits.push('Google Drive needs Android for recovery. WaMover cannot read the cloud backup.');
    if (business) steps.push(a.android === 'yes' ? 'Check Business restore eligibility on the spare Android first.' : 'Wait for access to a compatible Android before attempting recovery.');
  }
  if (cross(d)) links.push([cloud, 'Cloud backup limits']);
  const download = live && !business && cross(d) && a.keep === 'no' && a.registered === 'no' && a.setup === 'yes';
  if (live && !business && cross(d)) links.push([guides[d], 'After-setup instructions']);
  if (download) links.push([d === 'ai' ? '/android-to-iphone' : '/iphone-to-android', 'Windows transfer requirements']);
  const registration = active ? 'registered' : a.registered === 'no' ? 'unregistered' : 'registration not checked';
  const status = directions[d] + (a.setup === 'yes' ? ' · Device setup complete' : ' · Device setup incomplete') + ' · WhatsApp ' + registration;
  return { label, cause, check: live && !business && !protectedFirst ? check : '', route, protect, status, needs, steps, limits, links,
    protectedFirst, download };
}
