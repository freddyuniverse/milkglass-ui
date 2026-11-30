export type Theme3D = 'music' | 'fashion' | 'creator' | 'finance' | 'ui'
export const themes3D: { value: Theme3D; label: string }[] = [
  { value: 'music', label: 'Music & Audio' }, { value: 'fashion', label: 'Fashion & Streetwear' }, { value: 'creator', label: 'Creator & Camera' },
  { value: 'finance', label: 'Finance & Crypto' }, { value: 'ui', label: 'Everyday UI' },
]
export const icons3D: { name: string; label: string; theme: Theme3D }[] = [
  ['music_headphones', 'Headphones'], ['music_cassette', 'Cassette'], ['music_turntable', 'Turntable'], ['music_microphone', 'Studio mic'],
  ['music_synth', 'Synth'], ['music_guitar', 'Guitar'], ['music_drumpad', 'Drum pads'], ['music_speakers', 'Speakers'],
  ['fashion_sneaker', 'Sneaker'], ['fashion_hoodie', 'Hoodie'], ['fashion_cap', 'Cap'], ['fashion_sunglasses', 'Sunglasses'],
  ['fashion_watch', 'Watch'], ['fashion_tote', 'Tote'], ['fashion_jacket', 'Denim jacket'], ['fashion_perfume', 'Fragrance'],
  ['creator_camera', 'Film camera'], ['creator_ringlight', 'Ring light'], ['creator_podcast', 'Podcast'], ['creator_clapper', 'Clapper'],
  ['creator_drone', 'Drone'], ['creator_instant', 'Instant camera'], ['creator_laptop', 'Editing'], ['creator_tripod', 'Tripod'], ['creator_storyboard', 'Storyboard'],
  ['finance_piggybank', 'Savings'], ['finance_coins', 'Coins'], ['finance_wallet', 'Wallet'], ['finance_safe', 'Vault'],
  ['finance_crypto', 'Hardware wallet'], ['finance_growth', 'Growth'], ['finance_calculator', 'Calculator'], ['finance_chart', 'Performance'],
  ['ui_home', 'Home'], ['ui_settings', 'Settings'], ['ui_chat', 'Chat'], ['ui_bell', 'Notifications'],
  ['ui_calendar', 'Calendar'], ['ui_mail', 'Mail'], ['ui_pin', 'Location'], ['ui_search', 'Search'],
].map(([name, label]) => ({ name, label, theme: name.split('_')[0] as Theme3D }))

const B = import.meta.env.BASE_URL
export const photo = (n: 'yosemite' | 'forest' | 'lake', v: '' | '_sq' | '_thumb' = '') => `${B}photos/${n}${v}.webp`
