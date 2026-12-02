/* Original English dramatic screenplay adapted from the Jatayu story in the Ramayana.
   Dialogue is newly written for this film; it is not a verbatim scriptural translation. */
const CHAPTERS = [
  {
    title: 'Children of the Sky', place: 'The ancient heavens', mood: 'wonder', scene:'sunrise',
    actors: [{who:'jatayu',x:370,y:485,s:0.96,pose:'fly'},{who:'sampati',x:840,y:390,s:1.12,pose:'fly'}],
    lines: [
      ['Narrator','In an age when the skies belonged to birds of legend, two brothers were born into the lineage of Aruna, charioteer of the Sun.'],
      ['Narrator','The elder brother was Sampati. The younger was Jatayu. Both had powerful wings, keen eyes, and fearless hearts.'],
      ['Young Jatayu','Brother! Can you see the mountains below us? From up here, they look no bigger than stones!'],
      ['Sampati','Then keep your eyes upon the horizon, Jatayu. There is a world beyond every mountain.'],
      ['Young Jatayu','One day I will fly farther than any bird has flown!'],
      ['Sampati','And I will be near enough to catch you if you fall.'],
      ['Narrator','They raced across rivers, soared above forests, and filled the heavens with the sound of their wings.'],
      ['Narrator','They did not know that their greatest strength would never be measured by how high they could fly.'],
      ['Narrator','It would be measured by what they were willing to sacrifice.']
    ]
  },
  {
    title: 'The Race Toward the Sun', place: 'Above the burning clouds', mood: 'danger', scene:'sun',
    actors: [{who:'jatayu',x:735,y:530,s:0.80,pose:'fall'},{who:'sampati',x:520,y:350,s:1.30,pose:'shield'}],
    lines: [
      ['Narrator','One day the brothers challenged each other to follow the Sun across the heavens. They climbed higher, beyond every familiar cloud.'],
      ['Young Jatayu','Faster, Sampati! We are almost at the edge of the sky!'],
      ['Sampati','Not so close! The heat is growing dangerous!'],
      ['Narrator','The sunlight became a wall of fire. Jatayu struggled to breathe. His wings faltered beneath him.'],
      ['Young Jatayu','Brother ... I cannot see! My wings ... I am falling!'],
      ['Narrator','Sampati turned without hesitation. He spread his great wings across the blazing light, shielding Jatayu with his own body.'],
      ['Sampati','Stay beneath my wings! I will not let the Sun take you!'],
      ['Narrator','The terrible heat burned Sampati’s wings. Jatayu escaped its full force, but the brothers were separated as they fell.'],
      ['Young Jatayu','Sampati! Sampati! Where are you?'],
      ['Narrator','Sampati fell upon the Vindhya Mountains, unable to fly. Jatayu survived far away, never knowing his brother’s fate.'],
      ['Narrator','The sky that had brought them joy had divided them. Yet the courage of that moment would echo across generations.']
    ]
  },
  {
    title: 'A Promise to a King', place: 'The kingdom of Ayodhya', mood: 'warm', scene:'palace',
    actors: [{who:'dasharatha',x:430,y:560,s:1.03},{who:'jatayu',x:850,y:535,s:1.04,pose:'rest'}],
    lines: [
      ['Narrator','Years passed. Jatayu became a respected elder of the forests and formed a lasting friendship with Dasharatha, king of Ayodhya.'],
      ['Dasharatha','Jatayu, you command no army of men, yet you have the heart of a king.'],
      ['Jatayu','And you, Dasharatha, command a kingdom, yet speak to an old bird as a friend.'],
      ['Dasharatha','Friendship does not ask whether we walk upon the earth or fly above it.'],
      ['Jatayu','Then hear my promise: while these wings bear me, your house shall have a friend in the wilderness.'],
      ['Narrator','Neither knew how deeply those words would matter.'],
      ['Narrator','In time, Dasharatha’s beloved son Rama was sent into fourteen years of exile, accompanied by his wife Sita and his brother Lakshmana.'],
      ['Narrator','Grieving the separation, Dasharatha died. His sons traveled through the forests, far from the walls of Ayodhya.'],
      ['Narrator','Far ahead, one of their father’s oldest friends waited beneath the trees.']
    ]
  },
  {
    title: 'Guardian of Panchavati', place: 'The Godavari forest', mood: 'wonder', scene:'forest',
    actors: [{who:'rama',x:250,y:582,s:0.88},{who:'sita',x:500,y:585,s:0.88},{who:'lakshmana',x:715,y:579,s:0.87},{who:'jatayu',x:1010,y:510,s:0.86,pose:'rest'}],
    lines: [
      ['Narrator','Rama, Sita, and Lakshmana reached Panchavati, a beautiful wilderness near the River Godavari.'],
      ['Rama','Look, Lakshmana. An enormous bird watches us from that tree.'],
      ['Lakshmana','Remain alert, brother. These forests conceal many dangers.'],
      ['Jatayu','Lay aside your fears. I am Jatayu, son of Aruna’s lineage, and an old friend of your father.'],
      ['Rama','You knew my father, King Dasharatha?'],
      ['Jatayu','I did. His friendship was an honor I have never forgotten.'],
      ['Narrator','Rama embraced the aged bird as a cherished elder. Jatayu learned of Dasharatha’s death and the family’s exile.'],
      ['Jatayu','Your father is gone. But you are not without a friend. Whenever you enter the forest, I shall keep watch over Sita.'],
      ['Sita','Your kindness brings comfort to our home, Jatayu.'],
      ['Rama','Then you shall be family to us in this forest.'],
      ['Narrator','Beside the river, beneath flowering trees, they built a peaceful dwelling. And Jatayu kept his promise.']
    ]
  },
  {
    title: 'The Golden Deer', place: 'Panchavati', mood: 'suspense', scene:'deer',
    actors: [{who:'sita',x:300,y:580,s:0.95},{who:'rama',x:580,y:578,s:0.95},{who:'lakshmana',x:870,y:580,s:0.92},{who:'deer',x:1060,y:540,s:1.0}],
    lines: [
      ['Narrator','One day Ravana, ruler of Lanka, plotted to take Sita away from Rama. The rakshasa Maricha became a wondrous golden deer.'],
      ['Sita','Rama! Have you ever seen a creature so beautiful? It shines like gold among the trees.'],
      ['Rama','Its appearance is strange. But I shall follow it and learn what it truly is.'],
      ['Lakshmana','Brother, be wary. Such marvels may hide an enemy’s magic.'],
      ['Rama','Remain here and protect Sita until I return.'],
      ['Narrator','Rama pursued the deer deep into the forest. When his arrow struck Maricha, the demon cried out in Rama’s voice.'],
      ['Maricha','Ah, Sita! Ah, Lakshmana! Help me!'],
      ['Sita','That was Rama! Lakshmana, please go to him!'],
      ['Lakshmana','No ordinary enemy can overcome my brother. Something is wrong.'],
      ['Sita','I cannot remain here while he may be in danger!'],
      ['Narrator','At last Lakshmana left to find Rama. Sita stood alone at the hermitage.'],
      ['Narrator','And the enemy was already approaching.']
    ]
  },
  {
    title: 'The Abduction', place: 'The shadowed hermitage', mood: 'danger', scene:'abduction',
    actors: [{who:'sita',x:430,y:565,s:1.02},{who:'ravana',x:855,y:562,s:1.14}],
    lines: [
      ['Narrator','Ravana came disguised as a wandering ascetic. Sita welcomed him according to the customs of hospitality.'],
      ['Ravana','Why should a woman of such grace dwell in a forest hut? Come to Lanka and live among palaces.'],
      ['Sita','I am Rama’s wife. My heart and my duty are with him. Leave this place.'],
      ['Narrator','The stranger cast off his disguise, revealing Ravana, the formidable king of the rakshasas.'],
      ['Ravana','You reject the lord of Lanka? Then you shall come against your will!'],
      ['Sita','Rama! Lakshmana! Help me!'],
      ['Narrator','Ravana seized Sita and rose into the air. She called upon the river, the trees, and every creature of the forest to witness her abduction.'],
      ['Sita','O trees of Panchavati! Tell Rama where he must find me!'],
      ['Narrator','Her cries traveled above the treetops and through the valley.'],
      ['Narrator','There, among the branches, an old bird heard her voice.'],
      ['Jatayu','Sita? That is Sita!'],
      ['Narrator','Jatayu opened his wings. The promise made to Dasharatha had reached its hour of truth.']
    ]
  },
  {
    title: 'The Challenge', place: 'Above the forest canopy', mood: 'battle', scene:'confront',
    actors: [{who:'jatayu',x:380,y:435,s:1.15,pose:'fly'},{who:'ravana',x:930,y:530,s:1.10,pose:'chariot'},{who:'sita',x:1100,y:550,s:0.72}],
    lines: [
      ['Narrator','Jatayu looked upon Sita in Ravana’s grasp. He was old, and Ravana was armed. Yet the bird refused to turn away.'],
      ['Jatayu','Ravana! Stop! Release the woman you have stolen!'],
      ['Ravana','Who dares command me from the sky?'],
      ['Jatayu','I am Jatayu, friend of King Dasharatha. You have taken the wife of Rama, his son.'],
      ['Ravana','Then live long enough to watch me carry her away.'],
      ['Jatayu','A king should protect the innocent, not prey upon them. This deed will destroy you.'],
      ['Ravana','You are old. Your wings are weak. Leave while you can.'],
      ['Jatayu','Age has touched my body, not my duty.'],
      ['Sita','Jatayu, be careful! He is a powerful warrior!'],
      ['Jatayu','Fear not, child. I will do all that remains in my power.'],
      ['Narrator','Jatayu stretched his mighty wings across Ravana’s path.'],
      ['Jatayu','You will not pass without a fight!'],
      ['Narrator','And so an aged bird challenged the ruler of Lanka beneath the open heavens.']
    ]
  },
  {
    title: 'Battle Above the Trees', place: 'The storm of battle', mood: 'battle', scene:'battle',
    actors: [{who:'jatayu',x:470,y:428,s:1.15,pose:'attack'},{who:'ravana',x:915,y:485,s:1.16,pose:'battle'},{who:'sita',x:1130,y:550,s:0.68}],
    lines: [
      ['Narrator','Ravana drew his bow and sent arrows flying. The sky filled with flashing weapons.'],
      ['Ravana','Fall, foolish bird!'],
      ['Jatayu','Not while Sita still needs me!'],
      ['Narrator','Arrows struck Jatayu, but he surged forward and struck Ravana with his claws and beak.'],
      ['Narrator','He shattered Ravana’s bow and attacked his chariot. Its ornaments splintered beneath the blows of his wings.'],
      ['Sita','Jatayu! Please do not give up!'],
      ['Narrator','The great bird destroyed the creatures drawing the chariot and struck down its driver. Ravana’s vehicle collapsed.'],
      ['Ravana','Enough! You have earned my wrath!'],
      ['Jatayu','Then remember this day, Ravana! Even the oldest defender of dharma will stand against you!'],
      ['Narrator','The struggle was fierce. Feathers and broken arrows fell through the rushing air.'],
      ['Narrator','Jatayu fought with astonishing courage, but blood was draining from his wounds.'],
      ['Narrator','Ravana reached for his sword.']
    ]
  },
  {
    title: 'The Fallen Guardian', place: 'The forest floor', mood: 'sorrow', scene:'fall',
    actors: [{who:'jatayu',x:450,y:588,s:1.27,pose:'fallen'},{who:'ravana',x:975,y:400,s:0.93,pose:'fly'},{who:'sita',x:1090,y:420,s:0.75}],
    lines: [
      ['Narrator','Ravana struck with his sword. Jatayu’s wings were severed, and the sky spun away beneath him.'],
      ['Jatayu','Ahh ... Sita ...'],
      ['Narrator','The great bird fell into the forest. His strength and flight were gone.'],
      ['Sita','Jatayu! No!'],
      ['Narrator','Sita rushed to the fallen guardian and embraced him in grief.'],
      ['Sita','You fought for me when no one else could hear my cries.'],
      ['Jatayu','Do not lose hope ... Rama will find you.'],
      ['Narrator','Ravana seized Sita again and carried her toward the south. Her voice faded beyond the trees.'],
      ['Sita','Rama! Follow the southern sky!'],
      ['Narrator','Jatayu lay bleeding beneath the branches. He could no longer follow Ravana.'],
      ['Jatayu','I must ... tell Rama. I must stay alive ... until he comes.'],
      ['Narrator','The warrior’s battle was over. His final duty had only begun.']
    ]
  },
  {
    title: 'The Search for Sita', place: 'The shattered woodland', mood: 'suspense', scene:'search',
    actors: [{who:'rama',x:420,y:576,s:1.04},{who:'lakshmana',x:690,y:568,s:1.0},{who:'jatayu',x:1050,y:620,s:0.90,pose:'fallen'}],
    lines: [
      ['Narrator','Rama returned to Panchavati. The hermitage was empty. Sita was gone.'],
      ['Rama','Sita! Where are you? Answer me!'],
      ['Lakshmana','We will search the forest, brother. We must look for tracks and signs of struggle.'],
      ['Narrator','They found broken weapons and the shattered remains of a chariot. A terrible battle had taken place.'],
      ['Rama','Who has done this? Where have they taken her?'],
      ['Narrator','Beneath the trees lay a vast, wounded bird. His great wings were broken.'],
      ['Lakshmana','Rama ... look there. Someone is still alive.'],
      ['Rama','Jatayu? Old friend, what has happened to you?'],
      ['Jatayu','Rama ... I waited ... for you.'],
      ['Narrator','Rama knelt beside the guardian who had stood against Ravana alone.']
    ]
  },
  {
    title: 'The Last Words', place: 'Where the trees fall silent', mood: 'sorrow', scene:'lastwords',
    actors: [{who:'rama',x:400,y:555,s:1.10,pose:'kneel'},{who:'jatayu',x:720,y:625,s:1.13,pose:'fallen'},{who:'lakshmana',x:1000,y:575,s:0.99}],
    lines: [
      ['Jatayu','Ravana ... took Sita. I tried to stop him.'],
      ['Rama','You fought him? Alone?'],
      ['Jatayu','His chariot ... I broke it. But his sword ... my wings ...'],
      ['Rama','Do not struggle to speak. You have already done more than I can repay.'],
      ['Jatayu','He carried her ... toward the south.'],
      ['Lakshmana','We have the direction, Rama. The trail is not lost.'],
      ['Rama','My father called you friend. Today you have shown the love of a father.'],
      ['Jatayu','I could not ... bring her back.'],
      ['Rama','You gave everything to protect her. There is no shame in such courage.'],
      ['Narrator','Jatayu looked one last time upon Rama. His message was delivered; his duty was fulfilled.'],
      ['Jatayu','Find her ... Rama.'],
      ['Narrator','Then, in Rama’s arms, the king of birds breathed his last.'],
      ['Narrator','The forest fell silent. Rama wept for a friend who had given his life for Sita.']
    ]
  },
  {
    title: 'A Farewell Worthy of a King', place: 'The banks of the Godavari', mood: 'sorrow', scene:'funeral',
    actors: [{who:'rama',x:360,y:585,s:1.05},{who:'lakshmana',x:930,y:590,s:1.01}],
    lines: [
      ['Narrator','Rama would not leave Jatayu abandoned upon the forest floor.'],
      ['Rama','Lakshmana, prepare the funeral rites. We shall honor him as we would honor one of our own family.'],
      ['Lakshmana','His courage deserves no less.'],
      ['Narrator','The brothers prepared a pyre, offered prayers, and performed the sacred rites for the fallen bird.'],
      ['Rama','May your noble deed carry you to the blessed realms, Jatayu.'],
      ['Narrator','They went to the River Godavari and offered water in his memory.'],
      ['Narrator','Rama had lost his kingdom and his father. Now, searching for his wife, he mourned the death of another beloved elder.'],
      ['Rama','You stood against darkness when you could have turned away. I shall remember you.'],
      ['Narrator','The flames rose slowly into the evening sky.'],
      ['Narrator','Jatayu had fallen in battle. But in Rama’s heart, his honor lived.']
    ]
  },
  {
    title: 'The Brother on the Mountain', place: 'The Vindhya Mountains', mood: 'hope', scene:'cliff',
    actors: [{who:'sampati',x:345,y:570,s:1.25,pose:'rest'},{who:'hanuman',x:770,y:595,s:0.96},{who:'angada',x:1000,y:595,s:0.95}],
    lines: [
      ['Narrator','Far to the south, Rama’s allies searched for Sita. Among them were Hanuman and Angada, son of Vali.'],
      ['Narrator','Their journey led to the southern coast. Tired and uncertain, they spoke of Jatayu’s fate.'],
      ['Sampati','Wait. Did you say ... Jatayu?'],
      ['Angada','You know that name, old bird?'],
      ['Sampati','He is my younger brother. I lost him when we flew too near the Sun. Tell me: is he alive?'],
      ['Hanuman','He died defending Sita against Ravana. He fought with all the strength he had left.'],
      ['Narrator','Sampati bowed his head in grief. At last he knew what had become of the brother he had saved long ago.'],
      ['Sampati','I could not be beside him. But perhaps I can complete a part of his work.'],
      ['Angada','Then tell us: where has Ravana hidden Sita?'],
      ['Sampati','Across the ocean lies Lanka, the island kingdom of Ravana. Sita is there.'],
      ['Hanuman','Then the search is not lost! We know where to go!'],
      ['Narrator','Through aiding Rama’s messengers, Sampati fulfilled an ancient prophecy. His wings were restored.'],
      ['Narrator','The two brothers, though separated by years and distance, had now served the same righteous cause.']
    ]
  },
  {
    title: 'Across the Ocean', place: 'The sea and the island of Lanka', mood: 'hope', scene:'ocean',
    actors: [{who:'hanuman',x:490,y:375,s:1.24,pose:'leap'},{who:'sita',x:1085,y:570,s:0.92}],
    lines: [
      ['Narrator','Hanuman prepared to cross the ocean. Before him stretched waters that seemed to have no end.'],
      ['Hanuman','For Rama, for Sita, and for every soul who has aided this search, I will cross!'],
      ['Narrator','With a mighty leap, Hanuman flew over the sea toward Lanka.'],
      ['Narrator','He found Sita there, held captive but unwavering in her devotion to Rama.'],
      ['Sita','Has Rama truly sent you? Does he know where I am?'],
      ['Hanuman','He searches for you without rest. I bring his message, and soon he will come.'],
      ['Narrator','Hanuman returned to Rama with the long-awaited news.'],
      ['Narrator','Rama and his allies prepared for war. The island kingdom of Ravana would no longer be beyond their reach.'],
      ['Narrator','Jatayu had named the abductor. Sampati had revealed the destination. Hanuman had confirmed Sita was alive.'],
      ['Narrator','The long journey toward justice continued.']
    ]
  },
  {
    title: 'The Wings of Courage', place: 'Lanka and the memory of Jatayu', mood: 'victory', scene:'victory',
    actors: [{who:'rama',x:340,y:580,s:1.10},{who:'ravana',x:915,y:590,s:1.10,pose:'battle'},{who:'jatayu',x:640,y:305,s:0.96,pose:'fly',ghost:true}],
    lines: [
      ['Narrator','War came to Lanka. After a great struggle, Rama defeated Ravana. Sita was found, and the tyrant’s power was broken.'],
      ['Narrator','Jatayu did not live to see the final battle. He never heard the cries of victory.'],
      ['Narrator','But the courage of the old bird had helped set the search in motion.'],
      ['Narrator','Years earlier, Sampati had sheltered Jatayu beneath his wings. Later, Jatayu sheltered Sita with his own life.'],
      ['Narrator','Neither brother could know where his sacrifice would lead.'],
      ['Rama','The world will remember those who stood for what was right, even when they faced a power greater than their own.'],
      ['Narrator','Jatayu was not remembered because he won his battle. He was remembered because he refused to abandon someone in danger.'],
      ['Narrator','His wings were broken. His strength failed. His life ended beneath the trees.'],
      ['Narrator','But his honor did not fall.'],
      ['Narrator','The greatest courage is not certainty of victory. It is the choice to protect another when the cost may be everything.'],
      ['Narrator','This is the story of Jatayu — guardian of Sita, friend of Rama, and the bird whose sacrifice became immortal.']
    ]
  }
];
