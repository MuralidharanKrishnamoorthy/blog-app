// Keep IDs stable so rerunning the seed preserves edits to existing posts.
export const posts = [
  {
    id: "236323c9-e3f4-4493-9584-e175600935f8",
    author: 0,
    title: "The library that opens before the city wakes",
    content: `At six on Saturday morning I found a queue outside a shuttered stationery shop. Everyone had brought a book. A retired teacher unfolded a blue tarpaulin under the trees and suddenly the pavement became a reading room. The only rule was to leave a clear path for the milk delivery bicycles.

I took a place near the tea stall and read thirty pages of a novel I had carried around for three months. By eight the tarpaulin was rolled up and the shopkeeper was arranging notebooks in his window. I have started keeping a folding mat by the front door for Saturdays.`,
    comment: "Could you share the meeting time for next weekend?",
  },
  {
    id: "c86fd2f5-b6d0-4570-a708-096828e2b2c9",
    author: 1,
    title: "Why our search results kept jumping",
    content: `I typed the name of a recipe and watched it appear at the top of the list. A moment later the result vanished. The search for the first three letters had finished after the search for the full title, and our page had happily accepted both answers.

We reproduced the problem by delaying the first request in a test. We then cancelled stale requests and let only the latest search update the screen. My favourite test now clears the search field just before a response arrives. The full recipe list should stay visible.`,
    comment: "Clearing the field was the missing case in my own search tests.",
  },
  {
    id: "e304439b-a2af-4d1c-a960-9bd64d1204bc",
    author: 0,
    title: "A map of Chennai drawn in breakfast stops",
    content: `My uncle gives directions by telling you where to eat. Turn left at the shop with the brass coffee filters, cross the road after the idli cart and wait beside the bakery that sells coconut buns. I decided to draw his version of the neighbourhood on a sheet of brown paper.

We took the map for a walk on Sunday. Two streets had acquired new names, but the woman at the idli cart remembered him and asked whether he still wanted extra chutney. I added opening hours in pencil before folding the map into his shirt pocket.`,
    comment: "I would love to see the breakfast route drawn on that paper.",
  },
  {
    id: "3d22f998-f7c2-42f6-a2d9-5cf4dfadf69e",
    author: 1,
    title: "What a slow train taught me about offline forms",
    content: `The first time I used our field survey app on a train, I lost a carefully typed answer somewhere between two stations. The form had cleared itself as soon as I tapped Save. The server never received the request.

We changed the form to keep a local draft until the server confirmed receipt. Each submission carried the same identifier on retry, so a dropped response could no longer produce two records. On the next trip I switched airplane mode on and off six times and arrived with every answer intact.`,
    comment: "How do you show a pending draft when the reader reopens the app?",
  },
  {
    id: "ef78a2db-0f17-497e-a596-571a2ccb8cfc",
    author: 0,
    title: "Growing mint on a west-facing balcony",
    content: `The mint looked perfectly happy at breakfast and exhausted by four. I kept adding water until I noticed that the soil was still wet beneath the surface. A reflection from the opposite building was landing directly on the smallest pot every afternoon.

I moved the pot behind a taller curry leaf plant and took a photograph every evening for a week. By Friday the new leaves were upright well past sunset. The best part of the experiment was finally having enough mint for a whole jug of lime soda.`,
    comment: "My balcony gets the same afternoon glare. I am going to try moving the pots.",
  },
  {
    id: "fcb0092f-0ebd-4818-abfb-7515b98f3c82",
    author: 1,
    title: "The first five minutes of a code review",
    content: `Before opening the diff I run the old version and write down the steps that reveal the issue. This habit started after I approved a beautiful change to a checkout page that solved a completely different problem from the one our support team had reported.

Then I repeat the same steps on the branch. Once I know what changed for the person using the page, the questions I leave on the code become much shorter. Last week a single screenshot replaced a thread of twelve comments.`,
    comment: "Running the original version first would have saved me an entire afternoon yesterday.",
  },
  {
    id: "f0c7174b-da41-4276-ad35-d9fdcf82f0c7",
    author: 0,
    title: "Repairing my grandfather’s pocket radio",
    content: `The radio had been silent for years, but the tuning dial still moved with a satisfying click. At a repair stall near the bus stand, the technician asked me to describe the last sound I remembered hearing from it. I hummed the opening bars of the evening news.

He cleaned the battery contacts and turned the volume knob slowly. A cricket commentator came through the static in the middle of an appeal. We stood there listening until the umpire made a decision, both of us forgetting that I had a bus to catch.`,
    comment: "That pause for the umpire is my favourite part of this story.",
  },
  {
    id: "0dad92f2-c395-4d58-ac58-096204deb3df",
    author: 1,
    title: "A smaller dashboard for a busy kitchen",
    content: `Our canteen manager kept a notebook beside a dashboard that occupied an entire monitor. Every morning she copied three numbers into it before ordering vegetables. I spent a lunch shift beside her to understand which decisions those numbers supported.

We put tomorrow’s confirmed meals, today’s leftovers and the delivery cutoff on one screen. The monthly charts moved to a separate report. The notebook stayed, because the vegetable supplier still liked to negotiate over the phone and she needed somewhere to scribble prices.`,
    comment: "Did the kitchen team choose the order of the three numbers?",
  },
  {
    id: "07ba9035-385a-42d3-a4e5-85b996c3003e",
    author: 0,
    title: "Photographing the same street for a month",
    content: `I stood at the corner opposite the flower market at exactly seven each morning. For the first week I worried that I was taking the same photograph over and over. Then I printed the pictures and laid them across the dining table.

A jasmine seller had moved closer to the shade each day. A patch of scaffolding had climbed one floor at a time. On the rainy morning when I almost stayed home, the whole street appeared twice in a puddle by the kerb.`,
    comment: "The puddle photograph sounds like a wonderful final frame.",
  },
  {
    id: "72bcbd9e-5592-4435-ab97-19abace5e273",
    author: 1,
    title: "The bug hidden in a birthday reminder",
    content: `A colleague in California received a birthday reminder a day early. Our database held the right date, but the browser had converted midnight in one time zone into yesterday evening in another. Nobody on the original team had tested the page outside our office time zone.

We started treating birthdays as calendar dates throughout the form and database. Meeting invitations still needed a precise instant, so we left those alone. A pair of tests now opens the same birthday in two distant cities and checks that both calendars show the same square.`,
    comment: "The distinction between birthdays and meeting times finally made this click for me.",
  },
  {
    id: "5cb27568-887c-47a1-9a26-f91c53c77aba",
    author: 0,
    title: "A Sunday notebook for family recipes",
    content: `My mother measured tamarind by the size of a small lemon and rice by a steel tumbler that disappeared during our last move. The first time I tried to write her recipes down, she kept stopping me to ask why I was weighing everything.

We settled on cooking together while I photographed the pan at each stage. The page for onion chutney now has three pictures showing how far the onions should brown. That page has helped my brother more than any of the carefully measured ingredient lists.`,
    comment: "I am borrowing the idea of photographing the colour at each stage.",
  },
  {
    id: "ed085a85-00f9-472d-853b-db013187567d",
    author: 1,
    title: "What we learned from an empty inbox screen",
    content: `A new customer clicked Refresh nine times on an empty inbox. The server was healthy and the account had no messages yet. Our design displayed exactly the same blank rectangle while loading, after a failure and when there was nothing to read.

We wrote a separate sentence for each situation and gave the empty inbox a link to send a first message. In the next session the customer sent herself a test note and discovered the reply button without any help from us.`,
    comment: "A link to send a first message makes the empty screen much more useful.",
  },
  {
    id: "2fb1280d-f2d0-4b29-a634-20d0d1b4f283",
    author: 0,
    title: "Taking the long route home by bicycle",
    content: `The fastest road home took me past three noisy junctions and a row of parked buses. One evening a diversion sent me along the canal instead. The path added two kilometres and introduced me to a cricket match played with a bright yellow tennis ball.

By the third week I knew where the ball was likely to cross the path and which bridge had the gentlest slope. The longer ride usually cost me eight minutes. I started leaving the office ten minutes earlier.`,
    comment: "Is the canal path open on Sunday mornings too?",
  },
  {
    id: "314488a8-a7ab-4762-adcb-cbcd8e395aa5",
    author: 1,
    title: "A spreadsheet for our neighbourhood book exchange",
    content: `Our first exchange worked beautifully until three people brought identical copies of the same detective novel. We had recorded titles and borrowers in a shared sheet, but nobody knew which copy belonged to which neighbour.

We put a small numbered sticker inside each cover and added a row for every physical copy. Now a reader can reserve the next available copy while the original owner can still find the one with a handwritten dedication from her father.`,
    comment: "The numbered stickers would work well for our shared tool cupboard too.",
  },
  {
    id: "8b1ab629-5f48-470f-97f2-6c2ef5f9a4ff",
    author: 0,
    title: "Learning to listen on a dawn bird walk",
    content: `I arrived with binoculars, a camera and a list of species I hoped to photograph. Our guide asked us to sit down and close our eyes for five minutes. At first all I could hear was a bus reversing behind the lake.

Gradually a repeated whistle separated itself from the traffic. A second call answered from the reeds. When I finally lifted the binoculars I knew exactly where to look. The camera stayed in my bag until breakfast.`,
    comment: "Five quiet minutes sounds like a good way to start any walk.",
  },
  {
    id: "feb5063d-11f0-4647-aafe-b428345672f4",
    author: 1,
    title: "How a tiny fixture made our demo easier",
    content: `Our product demonstration used to begin with someone typing a dozen fake orders into a brand new account. Halfway through a presentation I realised every order had the same amount, making the sorting control impossible to demonstrate.

We wrote a small fixture with different dates, prices and delivery states. The most useful row was an order with a very long customer name. It exposed a layout issue on the narrow projector screen before the next presentation.`,
    comment: "I like having a deliberately long name in a demo dataset.",
  },
  {
    id: "269edf12-8293-4a86-b9ba-8296770070ce",
    author: 0,
    title: "The tailor who kept every scrap of cloth",
    content: `Behind the sewing machine stood a cabinet of shallow drawers labelled by colour. When I brought in an old shirt with a torn cuff, the tailor opened the blue drawer and pulled out a strip of cotton that matched the inside of the collar.

He had made the shirt six years earlier and saved the leftover fabric in case I ever needed it. I wore the repaired shirt to dinner that evening and spent most of the meal telling people to look closely at my sleeve.`,
    comment: "Six years is a remarkable amount of care for one shirt.",
  },
  {
    id: "11687ac5-ad20-462b-ab16-96f7c2df29d1",
    author: 1,
    title: "Making a festival schedule readable on a phone",
    content: `Our festival programme looked lovely on an A3 poster. On a phone I had to zoom in on the stage name, slide across to the time and then slide back to remember which performance I wanted to see.

We rebuilt the mobile view around the question people asked at the entrance. What can I watch right now? The first screen showed current performances with walking directions. A second list showed what was coming up next, grouped by starting time.`,
    comment: "Walking directions between stages would have helped me last year.",
  },
  {
    id: "66be5c11-8176-41bf-a50b-7a56e042ec2a",
    author: 0,
    title: "The morning our apartment shared a kitchen",
    content: `When the community hall opened for a weekend breakfast, six families arrived with six different plans for making dosa. We had two burners, one enormous bowl of batter and enough chutney to feed the entire street.

A child with a notebook started taking orders and drawing a star beside anyone who wanted an extra crispy edge. By nine the queue had turned into a row of chairs where neighbours were swapping recipes and planning next month’s menu.`,
    comment: "Please save me a place in the extra crispy queue.",
  },
  {
    id: "10410adc-0c8f-4e18-863c-6616a89b0852",
    author: 1,
    title: "Writing the handover I wanted on my first day",
    content: `My first task on a new team was to update a report that ran every Friday. The handover document described every column in impressive detail. It took me two days to find the person who actually read the report.

When I changed teams I put the reader’s name and the decision they made at the top of my own handover. I added one example of a normal week and one week when the numbers looked strange. My replacement spotted a missing delivery on her second Friday.`,
    comment: "An example of an unusual week is a useful addition to any handover.",
  },
];

// The first paragraph has more than one page of comments.
export const discussion = [
  posts[0].comment,
  "We start at six and pack up at eight. Bring something to sit on.",
  "Can I join halfway through? My first train arrives at half past six.",
  "Yes, look for the blue mat beside the stationery shop.",
  "Does everyone read the same book?",
  "Bring whatever you are reading. Last week someone brought a cookbook.",
  "I have two spare folding stools. Would they be useful?",
  "Definitely. A couple of regulars find it difficult to sit on the ground.",
  "Is there somewhere nearby to park a bicycle?",
  "There is a rack beside the tea stall. Bring a lock.",
  "I will bring my copy of The Blue Umbrella to lend after the session.",
  "We can put a few books on the little table for anyone who comes empty-handed.",
  "See you on Saturday. I will bring the stools and a spare mat.",
];
