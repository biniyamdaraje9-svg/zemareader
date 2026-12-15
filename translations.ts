import type { SampleDocument, UiLanguage, VoiceName } from '../types';

export const VOICE_OPTIONS: Array<{
  id: VoiceName;
  labelEn: string;
  labelAm: string;
  descEn: string;
  descAm: string;
}> = [
  {
    id: 'Kore',
    labelEn: 'Kore — Clear & Balanced',
    labelAm: 'ኮሬ — ግልጽ እና ሚዛናዊ ድምፅ',
    descEn: 'Crisp articulation for long documents and daily reading',
    descAm: 'ለረጅም ጽሑፎች እና ለዕለታዊ ንባብ የሚስማማ ግልጽ ድምፅ',
  },
  {
    id: 'Charon',
    labelEn: 'Charon — Deep & Steady',
    labelAm: 'ካሮን — ጥልቅ እና የረጋ ድምፅ',
    descEn: 'Grounded, calm voice ideal for news and books',
    descAm: 'ለዜና እና ለመጻሕፍት ተስማሚ የሆነ የረጋ ድምፅ',
  },
  {
    id: 'Zephyr',
    labelEn: 'Zephyr — Bright & Gentle',
    labelAm: 'ዜፊር — ብሩህ እና ለስላሳ ድምፅ',
    descEn: 'Soft, approachable tone for study notes and guides',
    descAm: 'ለትምህርት ማስታወሻዎች እና መመሪያዎች ተስማሚ ለስላሳ ድምፅ',
  },
  {
    id: 'Puck',
    labelEn: 'Puck — Warm & Expressive',
    labelAm: 'ፓክ — ሞቅ ያለ እና ገላጭ ድምፅ',
    descEn: 'Lively conversational rhythm for stories and dialogue',
    descAm: 'ለታሪኮች እና ለንግግሮች ተስማሚ ሕያው ድምፅ',
  },
  {
    id: 'Fenrir',
    labelEn: 'Fenrir — Firm & Direct',
    labelAm: 'ፌንሪር — ጠንካራ እና ቀጥተኛ ድምፅ',
    descEn: 'Focused delivery for instructions and alerts',
    descAm: 'ለመመሪያዎች እና ለማስታወቂያዎች ተስማሚ ጠንካራ ድምፅ',
  },
];

export const SAMPLE_DOCUMENTS: SampleDocument[] = [
  {
    id: 'sample-amharic-welcome',
    titleEn: 'Amharic Accessibility Guide',
    titleAm: 'የአማርኛ ተደራሽነት መመሪያ',
    language: 'am',
    content:
      'ሰላም! ወደ ዜማ አንባቢ እንኳን በደህና መጡ። ይህ መተግበሪያ ለዓይነ ሥውራን እና ስክሪን አንባቢ ለሚጠቀሙ ሰዎች በአማርኛ እና በእንግሊዝኛ በቀላሉ ጽሑፎችን እንዲያዳምጡ የተዘጋጀ ነው።\n\nበቁልፍ ሰሌዳ ብቻ ሁሉንም ተግባራት መቆጣጠር ይችላሉ። ንባብ ለመጀመር ወይም ለማቆም Alt እና P ን ይጫኑ። ወደ ቀጣዩ አንቀጽ ለመዝለል Alt እና N ን ይጠቀሙ።',
  },
  {
    id: 'sample-english-guide',
    titleEn: 'English Screen Reader Overview',
    titleAm: 'የእንግሊዝኛ ስክሪን አንባቢ መግለጫ',
    language: 'en',
    content:
      'Welcome to Zema Reader, an accessible bilingual voice workspace built for blind, low-vision, and screen reader users.\n\nEvery control supports full keyboard navigation, clear ARIA live announcements, high-contrast viewing modes, and natural speech in both English and Amharic. Press Alt plus P at any time to start or pause audio playback.',
  },
  {
    id: 'sample-amharic-proverb',
    titleEn: 'Ethiopian Wisdom & Literature',
    titleAm: 'የኢትዮጵያ ምሳሌያዊ አነጋገሮች',
    language: 'am',
    content:
      'ድር ቢያብር አንበሳ ያስር። አንድነት እና ትብብር ትልቅ ተግዳሮቶችን ለማሸነፍ ያስችላሉ።\n\nዕውቀት የሰው ልጅ ብርሃን ነው። በድምፅ የሚቀርብ ትምህርት እና ንባብ ለሁሉም ሰው እኩል የመማር ዕድል ይፈጥራል።',
  },
  {
    id: 'sample-bilingual-phrases',
    titleEn: 'Bilingual Amharic & English Phrases',
    titleAm: 'የአማርኛ እና እንግሊዝኛ የንግግር ሐረጎች',
    language: 'mixed',
    content:
      'Good morning! እንደምን አደሩ?\n\nCould you please read this document aloud? እባክዎ ይህን ጽሑፍ በድምፅ ያንብቡልኝ።\n\nThank you very much for your help. ስለ እርዳታዎ በጣም አመሰግናለሁ።',
  },
];

export const UI_TEXT: Record<
  UiLanguage,
  {
    skipToMain: string;
    skipToPlayer: string;
    brandName: string;
    navReader: string;
    navScanner: string;
    navLibrary: string;
    shortcutsBtn: string;
    uiLanguageLabel: string;
    switchToAmharic: string;
    switchToEnglish: string;
    themeLabel: string;
    themeLight: string;
    themeDark: string;
    themeHighContrast: string;
    textSizeLabel: string;
    sizeStandard: string;
    sizeLarge: string;
    sizeXLarge: string;
    voicePromptsLabel: string;
    voicePromptsOn: string;
    voicePromptsOff: string;
    readerHeading: string;
    readerSubheading: string;
    docTitleLabel: string;
    docTitlePlaceholder: string;
    samplesLabel: string;
    textInputLabel: string;
    textInputPlaceholder: string;
    importFileBtn: string;
    clearBtn: string;
    saveToLibraryBtn: string;
    copyTextBtn: string;
    translateToAmBtn: string;
    translateToEnBtn: string;
    summarizeBtn: string;
    cleanTextBtn: string;
    paragraphListHeading: string;
    paragraphCounter: string;
    playParagraphHint: string;
    emptyParagraphNotice: string;
    playerRegionLabel: string;
    playBtn: string;
    pauseBtn: string;
    resumeBtn: string;
    stopBtn: string;
    prevBtn: string;
    nextBtn: string;
    downloadAudioBtn: string;
    generatingAudio: string;
    playingStatus: string;
    pausedStatus: string;
    readyStatus: string;
    speechLanguageLabel: string;
    langAuto: string;
    langAmharic: string;
    langEnglish: string;
    voiceLabel: string;
    toneLabel: string;
    toneClear: string;
    toneCalm: string;
    toneWarm: string;
    toneNews: string;
    speedLabel: string;
    engineLabel: string;
    engineStudio: string;
    engineBrowser: string;
    scannerHeading: string;
    scannerSubheading: string;
    uploadImageLabel: string;
    uploadImageHint: string;
    scanOutputLangLabel: string;
    scanLangOriginal: string;
    scanLangAm: string;
    scanLangEn: string;
    scanBtn: string;
    scanningStatus: string;
    scanResultHeading: string;
    loadAndSpeakBtn: string;
    loadOnlyBtn: string;
    libraryHeading: string;
    librarySubheading: string;
    librarySearchLabel: string;
    librarySearchPlaceholder: string;
    filterAll: string;
    filterAmharic: string;
    filterEnglish: string;
    libraryEmptyTitle: string;
    libraryEmptyDesc: string;
    libraryEmptyCta: string;
    loadPassageBtn: string;
    deletePassageBtn: string;
    confirmDeleteBtn: string;
    cancelDeleteBtn: string;
    wordsUnit: string;
    charsUnit: string;
    paragraphsUnit: string;
    modalTitle: string;
    modalCloseBtn: string;
    modalIntro: string;
    shortcutPlayPause: string;
    shortcutStop: string;
    shortcutNext: string;
    shortcutPrev: string;
    shortcutSpeedUp: string;
    shortcutSpeedDown: string;
    shortcutLanguage: string;
    shortcutHelp: string;
    shortcutViews: string;
    screenReaderTipsHeading: string;
    screenReaderTip1: string;
    screenReaderTip2: string;
    screenReaderTip3: string;
    announcedSaved: string;
    announcedCopied: string;
    announcedCleared: string;
    announcedLoaded: string;
    announcedDeleted: string;
    announcedFileLoaded: string;
    announcedNoText: string;
    footerNote: string;
    readScreenBtn: string;
    detectedLabel: string;
    detectedAmharic: string;
    detectedEnglish: string;
    detectedMixed: string;
    speedDecrease: string;
    speedIncrease: string;
    offlineBanner: string;
    mobileNavLabel: string;
  }
> = {
  en: {
    skipToMain: 'Skip to main workspace',
    skipToPlayer: 'Skip to speech controls',
    brandName: 'Zema Reader',
    navReader: 'Reader Studio',
    navScanner: 'Scan & Read',
    navLibrary: 'Saved Library',
    shortcutsBtn: 'Shortcuts',
    uiLanguageLabel: 'Interface language',
    switchToAmharic: 'አማርኛ',
    switchToEnglish: 'English',
    themeLabel: 'Contrast theme',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeHighContrast: 'High Contrast',
    textSizeLabel: 'Text size',
    sizeStandard: 'Standard',
    sizeLarge: 'Large',
    sizeXLarge: 'Extra Large',
    voicePromptsLabel: 'Spoken UI prompts',
    voicePromptsOn: 'Spoken Prompts On',
    voicePromptsOff: 'Spoken Prompts Off',
    readerHeading: 'Bilingual Voice Reader',
    readerSubheading:
      'Write, paste, or import Amharic and English text. Navigate paragraph by paragraph using your keyboard or screen reader.',
    docTitleLabel: 'Document title',
    docTitlePlaceholder: 'Enter a title for this reading passage',
    samplesLabel: 'Quick bilingual samples',
    textInputLabel: 'Reading text (supports Amharic Ge’ez script and English)',
    textInputPlaceholder:
      'Paste or type Amharic (አማርኛ) or English text here, then press Alt + P or Activate Play to listen...',
    importFileBtn: 'Import .txt file',
    clearBtn: 'Clear text',
    saveToLibraryBtn: 'Save to library',
    copyTextBtn: 'Copy text',
    translateToAmBtn: 'Translate to Amharic',
    translateToEnBtn: 'Translate to English',
    summarizeBtn: 'Summarize for listening',
    cleanTextBtn: 'Clean punctuation for speech',
    paragraphListHeading: 'Accessible paragraph navigation',
    paragraphCounter: 'Paragraph',
    playParagraphHint: 'Activate any paragraph below to begin reading aloud from that point.',
    emptyParagraphNotice: 'Enter or load text above to inspect and navigate individual paragraphs.',
    playerRegionLabel: 'Text-to-speech playback controls',
    playBtn: 'Play Speech',
    pauseBtn: 'Pause',
    resumeBtn: 'Resume',
    stopBtn: 'Stop',
    prevBtn: 'Previous',
    nextBtn: 'Next',
    downloadAudioBtn: 'Download WAV',
    generatingAudio: 'Preparing speech audio...',
    playingStatus: 'Speaking',
    pausedStatus: 'Paused',
    readyStatus: 'Ready',
    speechLanguageLabel: 'Speech language',
    langAuto: 'Auto (Amharic / English)',
    langAmharic: 'Amharic (አማርኛ)',
    langEnglish: 'English',
    voiceLabel: 'Voice character',
    toneLabel: 'Speaking style',
    toneClear: 'Clear Reader',
    toneCalm: 'Calm & Patient',
    toneWarm: 'Warm Narrator',
    toneNews: 'Broadcast',
    speedLabel: 'Playback speed',
    engineLabel: 'Speech engine',
    engineStudio: 'Studio AI Voice (Amharic & English)',
    engineBrowser: 'Device Instant Voice',
    scannerHeading: 'Scan Image or Document to Speech',
    scannerSubheading:
      'Upload or paste a photo of printed Amharic or English text, medicine labels, or letters. Text and visual layout are extracted for audio reading.',
    uploadImageLabel: 'Choose image file (PNG, JPEG, WebP)',
    uploadImageHint: 'You can also paste a screenshot directly with Ctrl + V anywhere on this page.',
    scanOutputLangLabel: 'Extraction language',
    scanLangOriginal: 'Keep original (Amharic & English)',
    scanLangAm: 'Extract & describe in Amharic',
    scanLangEn: 'Extract & describe in English',
    scanBtn: 'Extract Text for Reading',
    scanningStatus: 'Reading image contents...',
    scanResultHeading: 'Extracted accessible text',
    loadAndSpeakBtn: 'Open in Reader & Speak',
    loadOnlyBtn: 'Open in Reader',
    libraryHeading: 'Saved Reading Library',
    librarySubheading: 'Passages saved locally on this device for fast keyboard and audio access.',
    librarySearchLabel: 'Search saved passages',
    librarySearchPlaceholder: 'Search by title or text...',
    filterAll: 'All Languages',
    filterAmharic: 'Amharic',
    filterEnglish: 'English',
    libraryEmptyTitle: 'No saved passages match your view',
    libraryEmptyDesc:
      'Save any Amharic or English text from the Reader Studio to build your offline-ready personal reading list.',
    libraryEmptyCta: 'Go to Reader Studio',
    loadPassageBtn: 'Open & Listen',
    deletePassageBtn: 'Delete',
    confirmDeleteBtn: 'Confirm Delete',
    cancelDeleteBtn: 'Cancel',
    wordsUnit: 'words',
    charsUnit: 'characters',
    paragraphsUnit: 'paragraphs',
    modalTitle: 'Keyboard Shortcuts & Screen Reader Guide',
    modalCloseBtn: 'Close dialog',
    modalIntro:
      'All shortcuts work globally without leaving your current focus, including inside the text editor.',
    shortcutPlayPause: 'Play or pause speech playback',
    shortcutStop: 'Stop playback and reset to first paragraph',
    shortcutNext: 'Jump to next paragraph',
    shortcutPrev: 'Jump to previous paragraph',
    shortcutSpeedUp: 'Increase playback speed',
    shortcutSpeedDown: 'Decrease playback speed',
    shortcutLanguage: 'Switch interface language (English / Amharic)',
    shortcutHelp: 'Open or close this shortcuts guide',
    shortcutViews: 'Switch between Reader, Scan & Read, and Library',
    screenReaderTipsHeading: 'Screen Reader Compatibility Tips',
    screenReaderTip1:
      'Switching the interface language automatically updates the page lang attribute between English (en) and Amharic (am) for NVDA, JAWS, VoiceOver, and TalkBack.',
    screenReaderTip2:
      'Use your screen reader landmark keys (H for headings, B for buttons, E for edit fields) to jump straight to the audio controls or paragraph list.',
    screenReaderTip3:
      'Enable High Contrast mode in the accessibility bar for pure black background, white text, and high-visibility yellow focus outlines.',
    announcedSaved: 'Saved passage to your reading library.',
    announcedCopied: 'Text copied to clipboard.',
    announcedCleared: 'Editor cleared.',
    announcedLoaded: 'Loaded passage into Reader Studio.',
    announcedDeleted: 'Deleted passage from library.',
    announcedFileLoaded: 'Imported text file into editor.',
    announcedNoText: 'Please enter or load text before starting speech.',
    footerNote: 'Zema Reader · Accessible Amharic & English Voice Workspace',
    readScreenBtn: 'Read Screen',
    detectedLabel: 'Detected',
    detectedAmharic: 'Amharic',
    detectedEnglish: 'English',
    detectedMixed: 'Amharic & English (Auto)',
    speedDecrease: 'Decrease speech speed',
    speedIncrease: 'Increase speech speed',
    offlineBanner: 'Offline Mode — Device Voice and Saved Library active',
    mobileNavLabel: 'Mobile navigation',
  },
  am: {
    skipToMain: 'ወደ ዋናው የሥራ ክፍል እለፍ',
    skipToPlayer: 'ወደ ድምፅ መቆጣጠሪያ እለፍ',
    brandName: 'ዜማ አንባቢ',
    navReader: 'ማንበቢያ',
    navScanner: 'ምስል አንባቢ',
    navLibrary: 'የተቀመጡ ጽሑፎች',
    shortcutsBtn: 'አቋራጭ ቁልፎች',
    uiLanguageLabel: 'የበይነገጽ ቋንቋ',
    switchToAmharic: 'አማርኛ',
    switchToEnglish: 'English',
    themeLabel: 'የንፅፅር ገጽታ',
    themeLight: 'ብሩህ',
    themeDark: 'ጨለማ',
    themeHighContrast: 'ከፍተኛ ንፅፅር',
    textSizeLabel: 'የጽሑፍ መጠን',
    sizeStandard: 'መደበኛ',
    sizeLarge: 'ትልቅ',
    sizeXLarge: 'በጣም ትልቅ',
    voicePromptsLabel: 'የበይነገጽ ድምፅ መልእክቶች',
    voicePromptsOn: 'የድምፅ መልእክት በርቷል',
    voicePromptsOff: 'የድምፅ መልእክት ጠፍቷል',
    readerHeading: 'የአማርኛ እና እንግሊዝኛ ድምፅ አንባቢ',
    readerSubheading:
      'በአማርኛ እና በእንግሊዝኛ ጽሑፍ ይጻፉ፣ ይለጥፉ ወይም ያስገቡ። በቁልፍ ሰሌዳ ወይም በስክሪን አንባቢ በአንቀጽ በአንቀጽ ያዳምጡ።',
    docTitleLabel: 'የጽሑፉ ርዕስ',
    docTitlePlaceholder: 'ለዚህ ጽሑፍ ርዕስ ያስገቡ',
    samplesLabel: 'ፈጣን የናሙና ጽሑፎች',
    textInputLabel: 'የንባብ ጽሑፍ (አማርኛ እና እንግሊዝኛ ይደግፋል)',
    textInputPlaceholder:
      'እዚህ ጋር የአማርኛ ወይም የእንግሊዝኛ ጽሑፍ ይጻፉ ወይም ይለጥፉ፤ ከዚያ Alt + P ወይም አጫውትን ይጫኑ...',
    importFileBtn: 'የ.txt ፋይል አስገባ',
    clearBtn: 'ጽሑፉን አጽዳ',
    saveToLibraryBtn: 'ወደ ቤተ-መጻሕፍት አስቀምጥ',
    copyTextBtn: 'ጽሑፉን ቅዳ',
    translateToAmBtn: 'ወደ አማርኛ ተርጉም',
    translateToEnBtn: 'ወደ እንግሊዝኛ ተርጉም',
    summarizeBtn: 'ለማዳመጥ አሳጥር',
    cleanTextBtn: 'ለንባብ ሥርዓተ-ነጥብ አስተካክል',
    paragraphListHeading: 'በአንቀጽ የሚመራ ተደራሽ ንባብ',
    paragraphCounter: 'አንቀጽ',
    playParagraphHint: 'ከዚያ ቦታ ጀምሮ በድምፅ ለማዳመጥ ከታች ያለውን ማንኛውንም አንቀጽ ይምረጡ።',
    emptyParagraphNotice: 'አንቀጾችን ለማየት እና ለመምረጥ ከላይ ጽሑፍ ያስገቡ ወይም ናሙና ይምረጡ።',
    playerRegionLabel: 'የጽሑፍ-ወደ-ድምፅ መቆጣጠሪያዎች',
    playBtn: 'በድምፅ አንብብ',
    pauseBtn: 'ለጊዜው አቁም',
    resumeBtn: 'ቀጥል',
    stopBtn: 'አቁም',
    prevBtn: 'ቀዳሚ',
    nextBtn: 'ቀጣይ',
    downloadAudioBtn: 'WAV አውርድ',
    generatingAudio: 'ድምፁን በማዘጋጀት ላይ...',
    playingStatus: 'በማንበብ ላይ',
    pausedStatus: 'ቆሟል',
    readyStatus: 'ዝግጁ',
    speechLanguageLabel: 'የንባብ ቋንቋ',
    langAuto: 'ራስ-ሰር (አማርኛ / እንግሊዝኛ)',
    langAmharic: 'አማርኛ',
    langEnglish: 'እንግሊዝኛ (English)',
    voiceLabel: 'የድምፅ ዓይነት',
    toneLabel: 'የአነባበብ ስልት',
    toneClear: 'ግልጽ አንባቢ',
    toneCalm: 'የረጋ እና ታጋሽ',
    toneWarm: 'ሞቅ ያለ ተራኪ',
    toneNews: 'የዜና አንባቢ',
    speedLabel: 'የንባብ ፍጥነት',
    engineLabel: 'የድምፅ ሞተር',
    engineStudio: 'ስቱዲዮ AI ድምፅ (አማርኛ እና እንግሊዝኛ)',
    engineBrowser: 'የመሣሪያ ፈጣን ድምፅ',
    scannerHeading: 'ምስል ወይም ሰነድ ወደ ድምፅ ቀይር',
    scannerSubheading:
      'የታተመ የአማርኛ ወይም የእንግሊዝኛ ጽሑፍ፣ የመድኃኒት መለያ ወይም ደብዳቤ ፎቶ ይስቀሉ። ጽሑፉ እና የምስሉ መግለጫ ለንባብ ይወጣል።',
    uploadImageLabel: 'ምስል ይምረጡ (PNG, JPEG, WebP)',
    uploadImageHint: 'በዚህ ገጽ ላይ በቀጥታ Ctrl + V በመጫን ስክሪንሾት መለጠፍም ይችላሉ።',
    scanOutputLangLabel: 'የውጤት ቋንቋ',
    scanLangOriginal: 'በዋናው ቋንቋ (አማርኛ እና እንግሊዝኛ)',
    scanLangAm: 'በአማርኛ አውጣ እና ግለጽ',
    scanLangEn: 'በእንግሊዝኛ አውጣ እና ግለጽ',
    scanBtn: 'ጽሑፉን ለንባብ አውጣ',
    scanningStatus: 'የምስሉን ይዘት በማንበብ ላይ...',
    scanResultHeading: 'የወጣው ተደራሽ ጽሑፍ',
    loadAndSpeakBtn: 'በማንበቢያ ክፈት እና አጫውት',
    loadOnlyBtn: 'በማንበቢያ ክፈት',
    libraryHeading: 'የተቀመጡ ጽሑፎች ቤተ-መጻሕፍት',
    librarySubheading: 'በፍጥነት በቁልፍ ሰሌዳ እና በድምፅ ለማግኘት በመሣሪያዎ ላይ የተቀመጡ ጽሑፎች።',
    librarySearchLabel: 'የተቀመጡ ጽሑፎችን ፈልግ',
    librarySearchPlaceholder: 'በርዕስ ወይም በጽሑፍ ይፈልጉ...',
    filterAll: 'ሁሉም ቋንቋዎች',
    filterAmharic: 'አማርኛ',
    filterEnglish: 'እንግሊዝኛ',
    libraryEmptyTitle: 'ምንም የተቀመጡ ጽሑፎች አልተገኙም',
    libraryEmptyDesc:
      'የግል የድምፅ ንባብ ዝርዝርዎን ለመገንባት ከማንበቢያ ክፍሉ ማንኛውንም ጽሑፍ ያስቀምጡ።',
    libraryEmptyCta: 'ወደ ማንበቢያ ሂድ',
    loadPassageBtn: 'ክፈት እና አዳምጥ',
    deletePassageBtn: 'አጥፋ',
    confirmDeleteBtn: 'ማጥፋትን አረጋግጥ',
    cancelDeleteBtn: 'ተወው',
    wordsUnit: 'ቃላት',
    charsUnit: 'ፊደላት',
    paragraphsUnit: 'አንቀጾች',
    modalTitle: 'የቁልፍ ሰሌዳ አቋራጮች እና የስክሪን አንባቢ መመሪያ',
    modalCloseBtn: 'መስኮቱን ዝጋ',
    modalIntro: 'ሁሉም አቋራጭ ቁልፎች በጽሑፍ መጻፊያ ውስጥ ሆነው ጨምሮ በማንኛውም ቦታ ይሠራሉ።',
    shortcutPlayPause: 'ንባብን አጫውት ወይም ለጊዜው አቁም',
    shortcutStop: 'ንባብን አቁም እና ወደ መጀመሪያው አንቀጽ ተመለስ',
    shortcutNext: 'ወደ ቀጣዩ አንቀጽ እለፍ',
    shortcutPrev: 'ወደ ቀዳሚው አንቀጽ ተመለስ',
    shortcutSpeedUp: 'የንባብ ፍጥነት ጨምር',
    shortcutSpeedDown: 'የንባብ ፍጥነት ቀንስ',
    shortcutLanguage: 'የበይነገጽ ቋንቋ ቀይር (አማርኛ / English)',
    shortcutHelp: 'ይህን የአቋራጭ ቁልፎች መመሪያ ክፈት ወይም ዝጋ',
    shortcutViews: 'በማንበቢያ፣ ምስል አንባቢ እና ቤተ-መጻሕፍት መካከል ቀይር',
    screenReaderTipsHeading: 'ለስክሪን አንባቢ ተጠቃሚዎች ምክሮች',
    screenReaderTip1:
      'ቋንቋ ሲቀይሩ የገጹ የቋንቋ መለያ በቀጥታ ከእንግሊዝኛ (en) ወደ አማርኛ (am) ስለሚቀየር NVDA፣ JAWS፣ VoiceOver እና TalkBack በትክክል ያነቡታል።',
    screenReaderTip2:
      'በስክሪን አንባቢ ፈጣን ቁልፎች (H ለርዕሶች፣ B ለአዝራሮች፣ E ለጽሑፍ ሳጥኖች) በቀጥታ ወደ ድምፅ መቆጣጠሪያው መዝለል ይችላሉ።',
    screenReaderTip3:
      'ለተሻለ እይታ በተደራሽነት አሞሌው ውስጥ ከፍተኛ ንፅፅር (High Contrast) ሁነታን ይምረጡ።',
    announcedSaved: 'ጽሑፉ ወደ ቤተ-መጻሕፍት ተቀምጧል።',
    announcedCopied: 'ጽሑፉ ተቀድቷል።',
    announcedCleared: 'የጽሑፍ ሳጥኑ ጸድቷል።',
    announcedLoaded: 'ጽሑፉ በማንበቢያ ውስጥ ተከፍቷል።',
    announcedDeleted: 'ጽሑፉ ከቤተ-መጻሕፍት ተሰርዟል።',
    announcedFileLoaded: 'ፋይሉ ወደ ማንበቢያ ገብቷል።',
    announcedNoText: 'ንባብ ከመጀመርዎ በፊት እባክዎ ጽሑፍ ያስገቡ።',
    footerNote: 'ዜማ አንባቢ · ተደራሽ የአማርኛ እና እንግሊዝኛ ድምፅ ማንበቢያ',
    readScreenBtn: 'ማያ ገጹን አንብብ',
    detectedLabel: 'የተለየ ቋንቋ',
    detectedAmharic: 'አማርኛ',
    detectedEnglish: 'እንግሊዝኛ',
    detectedMixed: 'አማርኛ እና እንግሊዝኛ (ራስ-ሰር)',
    speedDecrease: 'የንባብ ፍጥነት ቀንስ',
    speedIncrease: 'የንባብ ፍጥነት ጨምር',
    offlineBanner: 'ከመስመር ውጭ — የመሣሪያ ድምፅ እና የተቀመጡ ጽሑፎች ዝግጁ ናቸው',
    mobileNavLabel: 'የሞባይል አሰሳ',
  },
};
