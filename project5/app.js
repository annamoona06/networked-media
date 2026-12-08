const express = require('express');
const nunjucks = require('nunjucks');

const app = express();

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
nunjucks.configure('views', {
	autoescape: true,
	express: app,
});
app.set('view engine', 'njk');

let fileOpen = false;
let keyTaken = false;
let message = '';

let scene = 'hall';
let portrait = null;
let avatar = null;
let figure = null;
let profile = null;

app.get('/', (req, res) => {
	res.render('room.njk', {
		fileOpen: fileOpen,
		keyTaken: keyTaken,
		message: message,
	});

	message = '';
});

app.post('/click', (req, res) => {
	let thing = req.body.thing;

	if (thing === 'envelope') {
		fileOpen = !fileOpen;
		if (fileOpen) {
			message = 'You untie the string and lay the contents out.';
		} else {
			message = 'You slide everything back into the envelope.';
		}
	}

	if (thing === 'dianaFile') {
		message = 'Diana, 28. Status: deceased. Last reported contact: Evelyn Price, front desk, The Franklin Hotel.';
	}

	if (thing === 'fingerprints') {
		message = 'A fingerprint record. Ten prints, all on file.';
	}

	if (thing === 'hotelKey') {
		keyTaken = true;
		message = 'You pocket the key. The Franklin Hotel, Room 214.';
	}

	res.redirect('/');
});

app.get('/about', (req, res) => {
	res.render('about.njk');
});

app.get('/construction', (req, res) => {
	res.render('gallery.njk');
});

app.get('/talk', (req, res) => {
	res.redirect('/talk/start');
});

app.get('/talk/:id', (req, res) => {
	let line = dialogue[req.params.id];

	if (!line) {
		res.send('No dialogue line called ' + req.params.id);
		return;
	}

	if (line.scene) {
		scene = line.scene;
	}
	if (line.portrait !== undefined) {
		portrait = line.portrait;
	}
	if (line.avatar !== undefined) {
		avatar = line.avatar;
	}
	if (line.figure !== undefined) {
		figure = line.figure;
	}
	if (line.profile !== undefined) {
		profile = line.profile;
	}

	res.render('dialogue.njk', {
		line: line,
		scene: scenes[scene],
		portrait: portraits[portrait],
		avatar: portraits[avatar],
		figure: portraits[figure],
		profile: profiles[profile],
	});
});

app.listen(3000, () => {
	console.log('http://localhost:3000');
});

/* ------------------- dialogue stuff --------------------- */

const portraits = {
  camera:         "/images/camera_default.png",
  cam_empty:   "/images/camera_empty.png",
  cam_lookup:  "/images/camera_lookup.png",
  cam_calm:"/images/camera_calm.png",
  cam_remorse:"/images/camera_remorse.png",
  cam_standup:  "/images/camera_standing.png",

  chris:          "/images/profile_chris_default.png",
  chris_happy:    "/images/profile_chris_happy.png",
  chris_serious:  "/images/profile_chris_serious.png",
  chris_lookdown: "/images/profile_chris_lookdown.png",
  chris_shock:    "/images/profile_chris_shock.png",
  amanda:         "/images/profile_amanda_default.png",
  amanda_serious: "/images/profile_amanda_serious.png",
  red_pants:      "/images/room/red_pants.png",
  diana_file:     "/images/diana_file.png",
  hotel_key:    "/images/room/hotel_key.png"
};


const scenes = {
  vince_cigeratte: "url('/images/vince_cigeratte.png')",
  interrogation: "url('/images/vince_default.png')",
  vince_lookup:  "url('/images/vince_lookup.png')",
  vince_thinking:"url('/images/vince_thinking.png')",
  vince_redpants:  "url('/images/vince_redpants.png')",
  vince_remorse: "url('/images/vince_remorse.png')",
  vince_empty:   "url('/images/vince_empty.png')",
  vince_standup01:  "url('/images/vince_standup01.png')",
  vince_standup02:   "url('/images/vince_standup02.png')",
  empty:         "url('/images/vince_empty.png')",
  hall:          "#000"
};

const profiles = {
  vince: {
    Name: "Vince",
    Age: "27",
    Occupation: "Freelance Author"
  }
};

const dialogue = {
  start: {
    speaker: "",
    avatar: "chris",
    portrait: "camera",
    figure: "diana_file",
    profile: "vince",
    scene: "vince_redpants",
    text: "That- not trope... ",
    next: "opening_001"
  },

  opening_001: {
    speaker: "Chris",
    avatar: "chris_lookdown",
    scene:"vince_redpants",
    text: "... ...?",
    next: "opening_002"
  },
  
  opening_002: {
    speaker: "Chris",
    avatar: "chris_lookdown",
    scene:"vince_redpants",
    text: "?...!",
    next: "opening_01"
  },

  opening_01: {
    speaker: "Officer Chris",
    avatar: "chris_serious",
    text: `...it starts with a C.`,
    scene: "vince_cigeratte",
    next: "opening_02"
  },

  opening_02: {
    speaker: "Vince",
    avatar: null,
    text: "Caricature?",
    next: "opening_03"
  },

  opening_03: {
    speaker: "Officer Chris",
    avatar: "chris",
    text: `Cliche! There's that cliche for your type of people.
Y'know what I'm talking about?

The way you hold a cigarette so dramatically.
The emptiness of your pockets,

but ooooh the depths of your soul.

Now what's funny to me and, well,
funny about this conversation...

is for the astute ones, you'll notice
that they are always perverts.

Have you ever spoken to someone
like that Vince?

Everyone, and I mean, everyone,
who has ever been truly exceptional,
was a pervert.

Y'know what I mean!?`,
    next: "opening_041"
  },

  opening_041: {
    speaker: "Vince",
    avatar: null,
    scene:"interrogation",
    text: "...",
    next: "opening_04"
  },

  opening_04: {
    speaker: "Officer Chris",
    avatar: "chris_happy",
    text: `I'm just pulling yuh friend!
We just need some of your insight on
our situation, that's all.`,
    next: "opening_05"
  },

  opening_05: {
    speaker: "Vince",
    avatar: null,
    text: "I don't really think there's a situation.",
    scene: "vince_thinking",
    next: "opening_06"
  },

  opening_06: {
    speaker: "Officer Chris",
    avatar: "chris",
    text: `Woah, hey now... you aren't in any trouble.

Seeing how you and Diana were close
we're just here to converse a little.`,
    next: "player_choices_01"
  },

  player_choices_01: {
    speaker: "Officer Chris",
    avatar: "chris_happy",

    text: "Ain't nothing but a conversation.",

    choices: [

      {
        label: "Ask about his pants.",
        next: "pants_01"
      },

      {
        label: "Ask about relationship with Diana.",
        next: "relationship_01"
      },
    ]
  },

  player_choices_02: {
    speaker: "Officer Chris",
    avatar: "chris_happy",

    text: "let's go back to something a little more relevant",

    choices: [

      {
        label: "ask about relationship with Diana.",
        next: "relationship_01"
      },
    ]
  },

  player_choices_03: {
    speaker: "Officer Chris",
    avatar: "chris_serious",

    text: "Okay-",

    choices: [

      {
        label: "Ask about career",
        next: "career_01"
      },


      {
        label: "Ask about hotel",
        next: "hotel_01"
      },
    ]
    },

  pants_01: {
    speaker: "Officer ???",
    avatar: "amanda_speaker",
    text: `And I for one, would like to know
    what drives a person to draw a
    symbol on the nether region of your
    pants.`,
    scene:"vince_redpants",
    figure:"red_pants",
    next: "pants_02"
  },

  pants_02: {
    speaker: "Vince",
    avatar: null,
    scene: "vince_lookup",
    text: "Excuse you?",
    next: "pants_03"
  },

  pants_03: {
    speaker: "Officer Chris",
    avatar: "chris",
    scene: "interrogation",
    text: `She means that we don't mean to
judge or nothin' just that it's not
typical practice...`,
    choices: [

      {
        label: "My bad, let's move on.",
        next: "pants_end"
      },

      {
        label: "What was the symbol on your pants? did it mean something to you?",
        next: "pants_04"
      },
    ]
  },

  pants_04: {
    speaker: "Vince",
    avatar: null,
    scene: "vince_lookup",
    text: `Well Amanda, that's none of your business,
how about that?`,
    next: "pants_end"
  },

  pants_end: {
    speaker: "Vince",
    avatar: null,
    text: "... ...",
    next: "player_choices_02"
  },

  relationship_01: {
    speaker: "Officer Amanda",
    avatar: "amanda",
    text: "How long were you two together?",
    next: "relationship_02"
  },

  relationship_02: {
    speaker: "Vince",
    avatar: null,
    scene: "vince_lookup",
    text: `We were never together. I'm being honest, for the last 2 months,
    even when we were in that hotel seven nights a week, 
    she always left before I woke up.`,
    next: "relationship_03"
  },

  relationship_03: {
    speaker: "Officer Chris",
    avatar: "chris",
    text: "Did she ever tell you where she went?",
    next: "relationship_04"
  },

  relationship_04: {
    speaker: "Vince",
    avatar: null,
    scene: "vince_thinking",
    text: "I didn't care.",
    next: "relationship_05"
  },

  relationship_05: {
    speaker: "Officer Chris",
    avatar: "chris_shock",
    text: "You said seven nights a week?",
    next: "relationship_06"
  },

  relationship_06: {
    speaker: "Vince",
    avatar: null,
    scene: "vince_thinking",
    text: "Well, it started with one.",
    next: "relationship_07"
  },

  relationship_07: {
    speaker: "Officer Chris",
    avatar: "chris_shock",
    text: "Then jumped to seven?",
    next: "relationship_08"
  },

  relationship_08: {
    speaker: "Vince",
    avatar: null,
    text: "Over time.",
    next: "relationship_09"
  },

  relationship_09: {
    speaker: "Officer Chris",
    avatar: "chris",
    text: `I'm sorry but you say you two were
not together? I'm just a little
confused Vince, was this a
transaction? Were you paying her?`,
    next: "relationship_10"
  },

  relationship_10: {
    speaker: "Vince",
    avatar: null,
    scene: "vince_lookup",
    text: "I'm above hookers. It was a mutual... system.",
    next: "player_choices_03"
  },

  career_01: { 
    speaker: "Officer Amanda",
    avatar: "amanda",
    text: "This was before you were an author, correct?",
    next: "career_02"
  },

  career_02: {
    speaker: "Vince",
    avatar: null,
    text: "I've always been an author, just not published yet.",
    scene: "interrogation",
    next: "career_03"
  },

  career_03: {
    speaker: "Officer chris",
    avatar: "chris",
    text: "Where were you working at the time?",
    next: "career_04"
  },

  career_04: {
    speaker: "Vince",
    avatar: null,
    text: "I was a secretary at a law firm.",

    choices: [

      {
        label: "Ask about hotel",
        next: "hotel_01"
      },
    ]
  },

  hotel_01: {
    speaker: "Officer Amanda",
    avatar: "amanda",
    text: "Which hotel did you stay at?",
    next: "hotel_02"
  },

  hotel_02: {
    speaker: "Vince",
    avatar: null,
    text: "The Franklin Hotel",
    object: "hotel_key",
    choices: [

      {
        label: "How'd you afford this hotel every night on a secretary's salary?",
        next: "hotel_03"
      },
    ]
  },

  hotel_03: {
    speaker: "Vince",
    avatar: null,
    text: `...

 I worked for my dad.`,
    choices: [

      {
        label: "When’s the last time you talked with him?",
        next: "hotel_04"
      },
    ]
  },

  hotel_04: {
    speaker: "Vince",
    avatar: null,
    text: "... can’t remember",
    choices: [

      {
        label: "Ask about father",
        next: "pressure_01"
      },

      {
        label: "end interrogation",
        next: "abrupt_end"
      },
    ]
  },

  abrupt_end: {
    speaker: "Officer Amanda",
    avatar: "amanda",
    text: `Well. Thank you for your time. I think we have all the information we need.`,
    next: "abrupt_end_02"
  },

  abrupt_end_02: {
    speaker: "Officer Chris",
    avatar: "chris",
    text: `(Whispering) There's more I want to know.`,
    choices: [

      {
        label: "Ask about father",
        next: "pressure_01"
      },

      {
        label: "end interrogation but ARE YOU SURE?",
        next: "abrupt_end_03"
      },
    ]
  },

  abrupt_end_03: {
    choices: [

      {
        label: "ask about father",
        next: "pressure_01"
      },

      {
        label: "end interrogation (REALLY? DON'T TELL ME YOU'RE THIS LAZY)",
        next: "abrupt_end_04"
      },
    ]
  },

  abrupt_end_04:{
    choices: [

      {
        label: "ask about father",
        next: "pressure_01"
      },

      {
        label: "keep clicking",
        next: "abrupt_end_04"
      },
    ]
  },



  pressure_01: {
    speaker: "Officer Amanda",
    avatar: "amanda_serious",
    text: `Why'd he fire you?

Your father I mean.`,
    next: "pressure_02"
  },

  pressure_02: {
    speaker: "Vince",
    avatar: null,
    text: `Why what? That's my business. My
career is not what we're talking
about.`,
    next: "pressure_03"
  },

  pressure_03: {
    speaker: "Officer Amanda",
    avatar: "amanda",
    text: `We're talking about whatever I ask about.`,
    choices: [

      {
        label: "Ask about father",
        next: "outbreak_00"
      },

      {
        label: "Stay silent",
        next: "mental_01"
      },
    ]
  },

  mental_01: {
    speaker: "Officer Chris",
    avatar: "chris",
    text: `Well. Thank you for your time. I think we have all the information we need.`,
    next: "mental_02"
  },

  mental_02: {
    speaker: "Officer Chris",
    avatar: "chris",
    text: `We will reach back out if we happen to find anything about Diana's.`,
    next: "outbreak_051"
  },

  outbreak_00: {
    speaker: "Officer Amanda",
    avatar: "amanda",
    text: `Do you you still talk to your father?`,
    scene: "vince_thinking",
    next: "outbreak_01"
  },

  outbreak_01: {
    speaker: "Vince",
    avatar: null,
    scene: "vince_lookup",
    text: `Look. A girl is missing. Fine. I'll answer your questions. In fact, i'll do so without asking any in
return. But you two have been out
of line.

You accuse me of being a pervert!
Make fun of the way I hold a
cigarette!`,
    next: "outbreak_02"
  },

  outbreak_02: {
    speaker: "Officer Chris",
    avatar: "chris_shock",
    scene: "vince_standup01",
    portrait:"cam_standup",
    text: "!!!!!!!",
    next: "outbreak_03"
  },

  outbreak_03: {
    speaker: "Vince",
    avatar: null,
    text: `You were being sly! Rude and sly!`,
    scene: "vince_standup01",
    portrait:"cam_standup",
    choices: [

      {
        label: "Let him be.",
        next: "outbreak_04"
      },

      {
        label: "Try to calm down",
        next: "outbreak_051"
      },
    ]
  },

  outbreak_04: {
    speaker: "Vince",
    avatar: null,
    scene: "vince_standup02",
    text: `I don't like you. You and your...
judgemental faces. 

I am a poet, do
you understand?

How many books do you have
published?

I am a linguistically gifted,
special talent citizen. Whom of
which will not stand for this
harassment.`,
    next: "outbreak_05"
  },

  outbreak_05: {
    speaker: "Officer Chris",
    avatar: "chris_serious",
    portrait:"cam_standup02",
    text: `Out with it!`,
    next: "remorse_01"
  },

  outbreak_051: {
    speaker: "Officer Amanda",
    avatar: "amanda_serious",
    portrait:"interrogation",
    text: `Let's turn off the body cam`,
    next: "remorse_04"
  },

  remorse_01: {
    speaker: "Vince",
    avatar: null,
    text: `... ...I` ,
    next: "remorse_02"
  },

  remorse_02: { 
    speaker: "Officer Chris",
    avatar: "chris_serious",
    portrait:"cam_remorse",
    text: `Let's turn off the body cam.`,
    next: "remorse_03"
  },

  remorse_03: {
    speaker: "Amanda",
    avatar: "amanda_serious",
    portrait:"cam_remorse",
    scene: null,
    text: `... ...`,
    next: "end"
  },

  remorse_04: {
    speaker: "Vince",
    avatar: null,
    portrait:"cam_remorse",
    scene: "hall",
    text: `... ...` ,
    next: "remorse_05"
  },

  remorse_05: {
    speaker: "Vince",
    avatar: null,
    portrait:"cam_remorse",
    scene: "hall",
    text: `... ... ... ... ... ` ,
    next: "remorse_06"
  },

  remorse_06: {
    speaker: "Vince",
    avatar: null,
    portrait:"cam_remorse",
    scene: "hall",
    text: `... ... ... ... ... ... ... ... ... ... ... ... ... ` ,
    next: "remorse_07"
  },

  remorse_07: {
    speaker: "Vince",
    avatar: null,
    portrait:"cam_remorse",
    scene: "hall",
    text: `There is one thing you should know about Diana.` ,
    next: "remorse_08"
  },

  remorse_08:{
    speaker: "Vince",
    avatar: null,
    portrait:"cam_remorse",
    scene: "hall",
    text: `Find out more at https://www.instagram.com/halfmoonglowfilm/!` ,
    next: "remorse_08"
  },

  end: {
    speaker: "",
    avatar: null,
    scene: "hall",
    text: ``,
    choices: [

      {
        label: "play again",
        next: "start"
      },
    ]
  }



};