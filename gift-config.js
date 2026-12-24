/* Personalise your gift here. Add photos to assets/ and add their paths below.
   Captions and letter are editable original draft text. */
const memory = (file, caption, alt) => ({ src: 'assets/' + file, caption, alt });
window.GIFT = {
  recipient: "Prati",
  sender: "Mihir",
  hero: "assets/IMG_1589.jpeg",
  stations: [
    { name: "Lantern Grove", scene: "grove", icon: "✦", color: "#ffc67b", pos: [-7,-5], line: "You make even the quietest moments glow.", photos: [
      memory("IMG_3886.jpeg", "Christmas looks better with you.", "Prati and Mihir sitting together near a Christmas tree"),
      memory("IMG_3885.jpeg", "My favourite way to spend a little time.", "Prati playfully resting her chin on Mihir's hand"),
      memory("IMG_3875.jpeg", "A smile I could look at forever.", "The couple smiling by the decorated tree"),
      memory("IMG_1604.jpeg", "My favourite place is beside you.", "Prati leaning on Mihir beneath festive garlands"),
      memory("IMG_1607.jpeg", "Every little moment feels warmer with you.", "The couple leaning together under Christmas decorations")
    ]},
    { name: "Cocoa Cabin", scene: "cabin", icon: "☕", color: "#efa98f", pos: [7,-5], line: "Sweet treats, sweeter company.", photos: [
      memory("IMG_3357.jpeg", "That mischievous little smile.", "Prati sipping from a can with a straw"),
      memory("IMG_3356.jpeg", "Life is sweeter with you — and ice cream.", "The couple smiling with ice cream"),
      memory("IMG_3354.jpeg", "Two scoops and my favourite smile.", "Prati holding two ice cream cones"),
      memory("IMG_3521.jpeg", "You have my whole heart.", "Prati holding Mihir's cheek while they smile"),
      memory("IMG_3523.jpeg", "Our silliness is my favourite thing.", "The couple making playful faces together")
    ]},
    { name: "Moonlit Lake", scene: "lake", icon: "☾", color: "#9ddcf3", pos: [11,7], line: "Even when the world gets loud, you feel like peace.", photos: [
      memory("IMG_3711.jpeg", "Two people, one little universe.", "The couple in coordinating red outfits under festive lights"),
      memory("IMG_3714.jpeg", "More memories, more reasons to smile.", "Prati and Mihir smiling outside at night"),
      memory("IMG_3727.jpeg", "A little moment worth keeping.", "The couple close together in red outfits"),
      memory("IMG_3728.jpeg", "Happiness looks like this.", "The couple taking a smiling selfie"),
      memory("IMG_3730.jpeg", "My favourite partner in everything.", "Prati making a playful face beside Mihir")
    ]},
    { name: "Memory Observatory", scene: "observatory", icon: "◇", color: "#bcb4ff", pos: [-10,9], line: "If memories were stars, ours would fill the sky.", photos: [
      memory("IMG_3278.jpeg", "Our own little galaxy of silly faces.", "The couple posing against colorful arcade artwork"),
      memory("IMG_3279(1).jpeg", "Caught in the middle of a happy moment.", "Prati and Mihir making playful expressions"),
      memory("IMG_3281(1).jpeg", "That smile is everything.", "The couple smiling together at the arcade"),
      memory("IMG_3291.jpeg", "A little closer, a little happier.", "The couple leaning close for a selfie"),
      memory("IMG_3362.jpeg", "My favourite reflection is us together.", "A mirror selfie of Prati and Mihir embracing")
    ]},
    { name: "Wishing Tree", scene: "tree", icon: "❋", color: "#a6e0bb", pos: [0,17], line: "Here's to all the Christmases still to come.", photos: [
      memory("IMG_1585.jpeg", "A Christmas bow big enough for all my love.", "Mihir standing below a huge illuminated Christmas bow"),
      memory("IMG_1589.jpeg", "My favourite Christmas gift is you.", "Prati and Mihir smiling beneath Christmas lights"),
      memory("IMG_1590.jpeg", "Making magic out of ordinary moments.", "The couple making playful faces beside the bow"),
      memory("IMG_1594.jpeg", "A thousand little lights, one big wish.", "A giant illuminated Christmas gala tree"),
      memory("IMG_1599.jpeg", "May your smile shine brighter than every Christmas light.", "The couple smiling beside a decorated Christmas tree")
    ]},
    { name: "Toy Workshop", scene: "workshop", icon: "✣", color: "#f5a9a2", pos: [-10,22], line: "The little wonders that make Christmas feel magical.", photos: [
      memory("IMG_1618.jpeg", "A tiny world of teddies and festive surprises.", "An extravagant advent calendar and teddy bear decorations"),
      memory("IMG_1621.jpeg", "Even the little corners sparkle at Christmas.", "A cafe covered in teddy bears and Christmas garlands"),
      memory("IMG_1643.jpeg", "All the little treasures of the season.", "Christmas-themed decorations in a display window"),
      memory("IMG_1644.jpeg", "A whole winter wonderland in miniature.", "A festive carriage snow globe and decorations"),
      memory("IMG_1645.jpeg", "Christmas magic, tucked into every detail.", "Nutcracker figures and Christmas lanterns on shelves")
    ]},
    { name: "Frost Friends", scene: "friends", icon: "❄", color: "#a8e5f6", pos: [9,27], line: "The holiday is more fun when we share it.", photos: [
      memory("IMG_1631.jpeg", "Even the Grinch couldn't steal that smile.", "Prati posing with a green Christmas character"),
      memory("IMG_1672.jpeg", "Santa got to meet my favourite person too.", "Prati and Mihir sitting beside Santa Claus"),
      memory("IMG_1681.jpeg", "The sweetest smile at the reindeer barn.", "Prati smiling in front of the reindeer display"),
      memory("IMG_1682.jpeg", "A little festive adventure with the reindeer.", "Prati standing in front of three reindeer decorations"),
      memory("IMG_1690.jpeg", "A snowman and a smile that melts hearts.", "Prati posing beside a snowman mascot")
    ]},
    { name: "Starlight Plaza", scene: "plaza", icon: "✺", color: "#ffcf94", pos: [-7,35], line: "Among a million sparkling lights, I would still choose you.", photos: [
      memory("IMG_1664.jpeg", "Two smiles, one magical night.", "A selfie of the couple under glowing Christmas decorations"),
      memory("IMG_1666.jpeg", "A little Christmas fairytale, just for us.", "The couple standing below the illuminated horse at the Christmas festival"),
      memory("IMG_1668.jpeg", "Side by side, wherever our adventures take us.", "Prati and Mihir posing together under the bright festive entrance"),
      memory("IMG_1693.jpeg", "The world feels brighter when you're in it.", "The couple together in front of the sparkling Christmas installation"),
      memory("IMG_1696.jpeg", "Of all the lights, you are my favourite.", "A close-up playful selfie in colorful Christmas lighting")
    ]}
  ],
  finale: { name: "Aurora Lookout", scene: "lookout", icon: "✧", color: "#ffdfa0", pos: [0,44] },
  letter: [
    "Merry Christmas, Prati!",
    "I wanted to make you something a little different this year: a place where every light, every picture and every tiny surprise is a reminder of how much you mean to me.",
    "Thank you for the smiles, the silly photos, the quiet moments, the Christmas lights and the happiness you bring just by being yourself. I love that even the simplest memory becomes something special when it is ours.",
    "My wish for us is more laughter, more adventures, more photographs and more Christmases together. Wherever life takes us, I hope we keep finding our way back to each other.",
    "You are my favourite part of the story. Merry Christmas, my love."
  ]
};

/* Optional collectibles and eight original destination activities.
   The main memory quest never depends on completing a side activity. */
window.GIFT.activities = [
 {name:'Jingle-bell challenge',icon:'🔔',description:'Ring the festive bells in the order shown. Watch the golden chime glow!',items:['🔔','🎀','⭐'],sequence:[0,2,1,0],action:'Ring',reward:'Golden Bell'},
 {name:'Make a cocoa for two',icon:'☕',description:'Build a cosy cocoa: chocolate, milk, then marshmallows.',items:['🍫','🥛','🤍'],sequence:[0,1,2],action:'Add',reward:'Cocoa Mug'},
 {name:'Wish upon the frozen lake',icon:'❄',description:'Catch the three glimmering snowflakes. Every one holds a little wish.',items:['❄','✧','❅'],sequence:[2,0,1],action:'Catch',reward:'Ice Crystal'},
 {name:'Connect our constellation',icon:'✦',description:'Trace the numbered stars to create a constellation just for two.',items:['①','②','③','④'],sequence:[0,1,2,3],action:'Connect',reward:'Star Charm'},
 {name:'Decorate the wishing tree',icon:'🎄',description:'Hang the bauble, tie a bow, then crown the tree with its star.',items:['🔴','🎀','⭐'],sequence:[0,1,2],action:'Hang',reward:'Tree Bauble'},
 {name:'Wrap the little gift',icon:'🎁',description:'Choose the box, fold the paper, tie the ribbon, and add a heart tag.',items:['📦','🎄','🎀','💌'],sequence:[0,1,2,3],action:'Wrap',reward:'Tiny Present'},
 {name:'Build a snow friend',icon:'⛄',description:'Build from the snowball up: body, face, scarf and hat.',items:['⚪','🙂','🧣','🎩'],sequence:[0,1,2,3],action:'Place',reward:'Snowman Hat'},
 {name:'Light the Christmas plaza',icon:'🌟',description:'Match the festive lantern pattern and set the plaza glowing.',items:['🟡','🟢','🔴','🔵'],sequence:[0,2,1,3,0],action:'Light',reward:'Aurora Star'}
];
window.GIFT.ornamentKinds = [
 {name:'Golden bell',icon:'🔔',type:'bell',color:'#ffcf77'},
 {name:'Candy cane',icon:'🍬',type:'cane',color:'#df797d'},
 {name:'Christmas bauble',icon:'🔴',type:'bauble',color:'#bf556a'},
 {name:'Little gift',icon:'🎁',type:'gift',color:'#57a991'},
 {name:'Snowflake',icon:'❄',type:'flake',color:'#9ce8fa'},
 {name:'Golden star',icon:'⭐',type:'star',color:'#ffd678'},
 {name:'Christmas cookie',icon:'🍪',type:'cookie',color:'#d6a06a'},
 {name:'Heart ornament',icon:'♥',type:'heart',color:'#eaa0ab'}
];
window.GIFT.ornaments = window.GIFT.stations.map((st,i)=>{
  const prev=i===0?[0,-2]:window.GIFT.stations[i-1].pos; const dx=st.pos[0]-prev[0],dz=st.pos[1]-prev[1],len=Math.hypot(dx,dz)||1;
  const kind=window.GIFT.ornamentKinds[i];
  return [{...kind,id:i*2,pos:[prev[0]+dx*.5-dz/len*1.7,prev[1]+dz*.5+dx/len*1.7],location:'On the trail to '+st.name},
    {...window.GIFT.ornamentKinds[(i+3)%8],id:i*2+1,pos:[st.pos[0]+(i%2?2.6:-2.6),st.pos[1]-.8],location:'Beside '+st.name}];
}).flat();

window.GIFT.bellSound = 'sounds/bell.mp3';
