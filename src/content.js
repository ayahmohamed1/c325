// ★ EDIT THIS FILE ONLY ★

const content = {
  // --- Background music ---
  // Put your .mp3 file in public/music/ and set the filename here
  // Set to null to hide the music button
  music: '/music/music.mp3',

  // --- Secret Date / Password Protection ---
  password: {
    code: '2306',
    title: 'enter a secret date',
    subtitle: 'a date only we know ♡',
    buttonText: 'UNLOCK ♡',
    errorMessages: [
      'no babee!',
      'no try 2306',
    ],
    sticker: '/images/hello-kitty-crying.jpg',
  },

  welcome: {
    greeting: 'hello ',
    name: 'my love',
    question: 'would you like to open your gift?',
    yesButton: 'YES PLEASE',
    noButton: 'NO THANKS',
  },

  noThanks: {
    message: "i promise you'll like it",
    tryAgainButton: 'TRY AGAIN',
  },

  menu: {
    title: 'pick a gift',
    subtitle: 'choose one to open ↓',
    items: [
      { id: 'memories', icon: '📸', sticker: '/images/hello-kitty-camera.jpg', label: 'Captured\nMemories' },
      { id: 'flowers', icon: '🌷', sticker: '/images/hello-kitty-flowers.jpg', label: 'tottie\n' },
      { id: 'song', icon: '🎵', sticker: '/images/hello-kitty-music.jpg', label: 'our\nsong' },
      { id: 'letter', icon: '💌', sticker: '/images/hello-kitty-cake.jpg', label: 'Love\nLetter' },
    ],
  },

  memories: {
    title: 'our memories',
    returnButton: 'RETURN',
    images: [
      { src: '/images/memory1.jpg', label: '❤️', tag: 'my fav' },
      { src: '/images/memory2.jpg', label: '❤️', tag: 'cute' },
      { src: '/images/memory3.jpg', label: '❤️', tag: 'forever' },
      { src: '/images/memory4.jpg', label: '❤️', tag: 'love' },
      { src: '/images/memory5.jpg', label: '❤️', tag: 'always' },
      { src: '/images/memory6.jpg', label: '❤️', tag: 'mine' },
      { src: '/images/memory7.jpg', label: '❤️', tag: 'us' },
      { src: '/images/memory8.jpg', label: '❤️', tag: 'us' },
    ],
  },



  flowers: {
    title: 'for you',
    returnButton: 'RETURN',
    flowerName: 'lillie',
    flowerSubtitle: 'just like you — rare & beautiful',
    poems: [
      `"You are the light of my life, tottie. ❤️"`,
      `"Among a million stars, I’d always choose you. ⭐️"`,
      `"You’re the star I’d wish upon every night. "`,
      `"With you, even ordinary days feel special. ❤️"`,
      `"You’re the star that makes my darkest nights shine. ⭐️"`,
      `"You make my heart feel loved. ❤️"`,
      `"I’m so lucky to have you in my life. "`,
      `"You’re the only one who taught me how to truly love. ❤️"`,
    ],
  },

  song: {
    title: 'our song',
    returnButton: 'RETURN',
    // Put your .mp3 in public/music/ and update this path:
    audioSrc: '/music/music.mp3',
    remindsText: 'this song always makes me think of you',
    songTitle: 'our song',
    artist: 'for you 🎵',
    highlight: 'every lyric feels like us 💕',
  },

  letter: {
    title: 'a letter',
    returnButton: 'RETURN',
    message: `بصي يا نور، أنا بجد مش عارف أبدأ منين ولا أقولك إيه، ولا إزاي أقدر أوصفلك كل اللي جوايا، بس إنتي بجد فرقتي في حياتي بطريقة أنا نفسي مكنتش أتخيلها.

إنتي علمتيني حاجات كتير أوي، وأهم حاجة علمتيني يعني إيه أحب حد بجد، ويعني إيه وجود شخص واحد في حياتك يقدر يحول أسوأ يوم في حياتك لأحلى يوم ممكن تعيشه.

ومهما اتكلمت ومهما قلتلك كلام حلو عمري ما هوفيكي حقك، لأنك تستاهلي أكتر بكتير من أي كلام ممكن أقوله.

إنتي بجد أكتر إنسانة بحس معاها بالراحة في كل حاجه ، وأكتر واحدة بحب أتكلم معاها وأحكيلها كل حاجة حتى لو كانت أبسط تفاصيل يومي.

أنا بحبك أوي و بتوحشيني طول الوقت، وحتى لو لسه شايفك من دقيقة واحدة هتوحشيني برضه. بيوحشني كلامنا وضحكنا ووقتنا مع بعض، وبيوحشني مجرد وجودك جنبي. وحتى لما بنقعد ساكتين مع بعض من غير ما نتكلم أنا ببقى أسعد إنسان في الدنيا.

إنتي مش محتاجة تعملي أي حاجة عشان تفرحيني، كفاية بس إنك تكوني موجودة. ، وإنتي الإنسانة اللي هختارها كل مرة من غير ما أفكر.

أنا قبل ما أعرفك كنت شخص، وبعد ما عرفتك بقيت شخص تاني خالص. وبصراحة أنا حاسس إن عمري كله هو الكام شهر اللي عرفتك فيهم، وإن كل السنين اللي قبل ما أشوفك مكنتش بنفس جمال الأيام اللي عيشتها معاكي.

ولو رجع بيا الزمن ألف مرة هختار إني أعرفك وأحبك وأقع في حبك من أول وجديد في كل مرة، لأن حبك هو الحاجة اللي عمري ما هندم عليها مهما حصل.

وعايزك تعرفي إنك مش بس حبيبتي، إنتي حياتي  وأجمل حاجة حصلتلي في حياتي. إنتي الشخص اللي أول ما بيحصلي أي حاجة في يومي ببقى نفسي أحكيله عنها، وإنتي أول واحدة بتيجي في بالي لما بفرح ولما بزعل ولما بكون محتاج حد جنبي.

بحب فيكي كل حاجة، حتى التفاصيل الصغيرة اللي يمكن إنتي نفسك مش واخدة بالك منها. بحب ضحكتك وصوتك وطريقتك في الكلام  وكل حاجة بتخليكي إنتي.

ولو سألتيني عن أجمل حاجة في حياتي هقولك إنتي من غير أي تردد. ولو سألتيني أنا نفسي في إيه من الدنيا هقولك إني أفضل معاكي وأشوفك مبسوطة وضحكتك منورة وشك دايمًا.

أنا مش عايز من الدنيا غير إني أفضل سبب في ضحكتك، وأكون الشخص اللي تقدري تروحي له في أي وقت وتلاقيه جنبك. نفسي أشاركك كل لحظة حلوة في حياتي وأكون معاكي حتى في أصعب لحظاتك.

ولو كان عندي فرصة أكتبلك كل يوم كلام عن حبي ليكي فصدقيني الكلام هيخلص قبل ما أقدر أوصفلك ربع اللي جوايا.

إنتي مش مجرد جزء من حياتي يا نور، إنتي أجمل جزء فيها، وإنتي الحكاية اللي نفسي أفضل أعيشها طول عمري.

ربنا يخليكي ليا وتفضلي في حياتي دايمًا وميحرمنيش منك ولا من صوتك ولا من ضحكتك.

بحبك أكتر ما تتخيلي وأكتر ما الكلام يقدر يوصف وأكتر من أي حاجة ممكن أقولها.

ومهما عدت علينا أيام وسنين هتفضلي إنتي نجمتي ونوري وأجمل صدفة وأحلى اختيار في حياتي. ❤️
و ربنا يخليكي ليا يا حبيبة قلبي و نكبر و نحقق كل اللي نفسنا فيه مع بعض يا احلى حاجه شافتها عنيا في حياتي كلها❤️❤️❤️`,
    signoff: 'I love you always,',
    signature: 'Your love ♡',
  },


}

export default content
