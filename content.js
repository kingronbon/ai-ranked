var settings = {
  xpPerCorrect: 10,
  xpPerLesson: 20,
  xpPerfectBonus: 10,
  hearts: 5,
  shuffleOptions: true,
};

var mascot = {
  idle: "images/mascot.png",
  right: "images/mascot-right.png",
  wrong: "images/mascot-wrong.png",
};

var messages = {
  welcome: "Ready to learn something new?",
  right: ["Nice!", "Correct!", "You got it!", "Nailed it!", "Yes!"],
  wrong: ["Not quite.", "Oops!", "So close!", "Try again next time."],
};

var ranks = [
  { name: "Bronze", xp: 0, color: "#cd7f32" },
  { name: "Silver", xp: 100, color: "#9aa5b1" },
  { name: "Gold", xp: 250, color: "#f5b301" },
  { name: "Platinum", xp: 450, color: "#3fb4c4" },
  { name: "Diamond", xp: 700, color: "#3b82f6" },
];

var modules = [
  // Module 1: AI Basics
  {
    title: "AI Basics",
    description:
      "What AI actually is, how machines learn from data, and why chatbots end up getting things wrong sometimes.",
    lessons: [
      // Lesson 1
      // Sources:
      // - Origin of the term (1955 proposal, 1956 workshop): https://ai.umbc.edu/news/post/151898/
      //   and https://www-formal.stanford.edu/jmc/slides/dartmouth/dartmouth/node1.html
      // - Narrow AI is the only type that exists today: https://www.ibm.com/think/topics/artificial-intelligence-types_msm_moved
      // - AGI is theoretical: https://www.ibm.com/think/topics/artificial-general-intelligence-examples
      // - Experts debate the definition: https://ibm.com/think/news/ruchir-puri-useful-artificial-intelligence
      // - AI does not think like a human: https://ai4k12.org/wp-content/uploads/AI4K12_Five_Big_Ideas_Poster_v2.pdf
      {
        title: "Lesson 1: What Is AI?",
        slides: [
          {
            title: "What is AI?",
            text: "Artificial intelligence (AI) is basically software that is able to handle jobs that we would normally think need a human brain to do.\nSome examples would be recognizing a friend's face in a photo, understanding spoken words, translating a sentence, or suggesting a video that you'll probably like.\nThe name 'artificial intelligence' first showed up in a 1955 proposal for a summer workshop at Dartmouth College. That workshop took place in 1956, and because of this most people treat it as the moment that AI became its own field.",
          },
          {
            title: "Narrow AI",
            text: "Every AI that exists today is narrow AI, meaning that each one is designed for a single kind of job and nothing more than that.\nFor example, a music app's AI can't drive a car, and a translation AI can't play chess. Chatbots are narrow too (even though it may look like they can do anything) because they were built to work with text.\nNarrow AI can still be really powerful though, it's just good at one job and that's pretty much it.",
          },
          {
            title: "General AI",
            text: "General AI (often shortened to AGI) would be a machine that learns and adapts the way a person does, meaning it could jump from solving math problems to writing an essay to helping you cook without needing to be rebuilt each time.\nFor now, AGI only exists as an idea. Experts still argue about what the term should even mean, so you should be skeptical of any headline that is claiming it has already arrived.",
          },
          {
            title: "AI doesn't think like us",
            text: "AI experts who wrote teaching guidelines for schools point out that AI can work through very complicated problems, however it doesn't think the way that a person does.\nEssentially what it does is spot patterns in data and then use those patterns in order to make predictions or decisions for one particular task. So it's really good at patterns, but it doesn't actually understand things the way we do.\nThose same guidelines also note that AI can change society for better and for worse (Module 3 goes into this more).",
          },
          {
            title: "AI in your day",
            text: "Chances are that you run into AI a lot more often than you actually notice:\n- Voice assistants that make sense of what you say\n- Spam filters that sort your email\n- Map apps that predict traffic\n- Video and music apps that suggest what to play next\nAll of these are doing the same basic thing, which is finding patterns in data to do one specific job.",
          },
        ],
      },
      {
        title: "Quiz 1",
        questions: [
          {
            question: "Which statement best describes the AI we have today?",
            options: [
              "Software that understands the world just like a person does",
              "A program that can handle any job a human can",
              "Software that spots patterns in data to do specific tasks",
              "A fixed list of rules a programmer wrote that never changes",
            ],
            answer: 2,
            explain:
              "This is because every AI around today is narrow, meaning it uses patterns in data for particular jobs such as filtering spam or translating text. It doesn't understand anything the way that a person would.",
          },
          {
            question: "What is 'narrow AI'?",
            options: [
              "AI designed for one specific kind of job",
              "AI that only a handful of companies are allowed to use",
              "AI trained on a small amount of data",
              "AI that thinks exactly the way a human does",
            ],
            answer: 0,
            explain:
              "Narrow AI is a specialist, so a chess AI plays chess and a translation AI translates, but neither one is able to take over the other's job.",
          },
        ],
      },

      // Lesson 2
      // Sources:
      // - What machine learning is: https://www.ibm.com/think/topics/machine-learning
      // - Three types (supervised, unsupervised, reinforcement): https://www.ibm.com/topics/machine-learning-algorithms
      // - Unsupervised clustering example: https://www.ibm.com/blog/machine-learning-types/
      // - ML needs lots of data: https://lists.aaai.org/ai4k12/cache/15944264/2.pdf
      {
        title: "Lesson 2: How Machines Learn",
        slides: [
          {
            title: "Rules vs. examples",
            text: "Regular software runs on rules that a programmer has to write out by hand. The problem with this is that some problems are way too messy for that (try writing exact rules for finding a cat in any photo and you'll see it's pretty much impossible).\nMachine learning takes a different route. Instead of writing rules, we feed the computer a lot of examples and let it work out the patterns by itself.\nThis is how a machine learning model is able to make predictions without anyone having to hard-code step-by-step instructions for it.",
          },
          {
            title: "The learning process",
            text: "1. Gather training data, which is the examples that the computer will learn from (like photos tagged 'cat' or 'not cat').\n2. Train a model. The computer works through all of the examples and keeps tweaking itself until patterns start to show up.\n3. Test it on new examples that it hasn't seen yet, in order to find out if it actually learned anything.\n4. Predict. Give it a brand-new photo and it will guess whether there is a cat in it or not.",
          },
          {
            title: "Three ways machines learn",
            text: "Supervised learning: every example comes with a label (the right answer), like photos that are tagged 'cat'.\nUnsupervised learning: the examples don't have labels, so the model has to find groups by itself, like clustering shoppers that have similar habits together.\nReinforcement learning: the model gets rewards for good moves and penalties for bad ones, so it learns to get as much reward as it can. A good example of this is a game-playing AI that practices millions of rounds.",
          },
          {
            title: "Why data is so important",
            text: "Machine learning is all about finding patterns, and in order to do it well it needs a huge amount of data.\nIf you feed it bad data (blurry, mislabeled, or one-sided) then the model will just pick up bad or one-sided patterns. People sum this up as 'garbage in, garbage out,' which is kind of obvious but it's still a really important idea.\nBasically, a model is only ever going to be as good as what it learned from.",
          },
        ],
      },
      {
        title: "Quiz 2",
        questions: [
          {
            question: "In machine learning, what does 'training data' mean?",
            options: [
              "Rules a programmer types in by hand",
              "The examples a model learns from",
              "The answers a model gives once it's trained",
              "The questions people type into the AI",
            ],
            answer: 1,
            explain:
              "Training data is the collection of examples that a model studies. Whatever it gives you after that is called a prediction, which is a different thing.",
          },
          {
            question:
              "Which kind of machine learning learns from examples that already come with the right labels?",
            options: [
              "Unsupervised learning",
              "Reinforcement learning",
              "Rule-based programming",
              "Supervised learning",
            ],
            answer: 3,
            explain:
              "Supervised learning uses labeled examples, like photos tagged 'cat' or 'not cat'. Unsupervised learning doesn't have labels and reinforcement learning works with rewards instead, so neither of those fit.",
          },
        ],
      },

      // Lesson 3
      // Sources:
      // - LLMs predict next tokens: https://www.manning.com/preview/understanding-ai/chapter-2
      // - Next-word prediction and fine-tuning: https://cset.georgetown.edu/article/the-surprising-power-of-next-word-prediction-large-language-models-explained-part-1/
      //   and https://cset.georgetown.edu/article/how-developers-steer-language-model-outputs-large-language-models-explained-part-2/
      // - Pre-training then fine-tuning with human feedback: https://www.ibm.com/topics/machine-learning-algorithms
      // - Tokens can be words or parts of words: https://www.techtarget.com/news/How-do-LLMs-like-ChatGPT-work/834976/
      // - Image generators (diffusion): https://arxiv.org/pdf/2211.13095
      // - Hallucinations: https://arxiv.org/pdf/2508.10272 (preprint) and https://www.aol.com/news/ai-hallucinations-why-chatbots-things-211500516.html
      {
        title: "Lesson 3: Chatbots and Generative AI",
        slides: [
          {
            title: "Generative AI",
            text: "So far, most of the AI that we've covered sorts things or predicts things, like 'cat or not cat.'\nGenerative AI is different because it actually produces new content, such as text, images, music, or code, based on a description that you type in.\nChatbots are powered by something called large language models (LLMs), which learn from massive amounts of text.",
          },
          {
            title: "How a chatbot writes",
            text: "At its core, an LLM is basically a prediction machine. It reads some text, guesses the next small chunk that should come after it, and keeps repeating that over and over one chunk at a time. These chunks are called tokens.\nThat is the simple version though. Once the first stage of training is done, developers also fine-tune the model, often by using feedback from real people, so that its answers end up being easier to understand and more helpful.",
          },
          {
            title: "How image generators work",
            text: "Image generators take a slightly different approach. A lot of them are diffusion models, which are trained on images paired with captions in order to remove noise one step at a time.\nTo create a picture, the model starts with pure random noise and keeps cleaning it up again and again until what's left matches your text prompt.",
          },
          {
            title: "Hallucinations",
            text: "A hallucination is when a chatbot hands you an answer that is false or made up, but it says it with total confidence like it's completely sure.\nLLMs don't actually know facts the way people do, and they aren't trying to fool you either. Researchers even say that hallucinations might never go away completely.\nThis is why chatbots tell you to double-check them, since something can sound completely right and still be wrong.",
          },
        ],
      },
      {
        title: "Quiz 3",
        questions: [
          {
            question:
              "Why can a chatbot sound totally confident even when it's giving a wrong answer?",
            options: [
              "It's designed to trick users on purpose",
              "It only learned from a single website",
              "It ran out of tokens halfway through the answer",
              "It produces text that sounds likely and doesn't always check facts",
            ],
            answer: 3,
            explain:
              "Language models produce text that fits patterns, but nothing in that process automatically checks if it's true. Because of this, a wrong answer can end up sounding just as sure as a correct one.",
          },
          {
            question: "In a language model, what is a 'token'?",
            options: [
              "A password that unlocks the chatbot",
              "A small chunk of text, like a word or part of a word",
              "A point you earn for asking questions",
              "One complete sentence the model writes at a time",
            ],
            answer: 1,
            explain:
              "LLMs read and write one token at a time, and a token can either be a whole word or only a piece of one.",
          },
        ],
      },

      // Lesson 4
      // Sources:
      // - Perception is a Big Idea in AI (computers perceive the world using sensors): https://lists.aaai.org/ai4k12/cache/15944264/2.pdf
      // - Facial analysis error rates (training/test data lacked variety): https://news.mit.edu/2018/study-finds-gender-skin-type-bias-artificial-intelligence-systems-0212
      {
        title: "Lesson 4: How AI Sees and Hears",
        slides: [
          {
            title: "Computers use sensors",
            text: "Computers sense the world through sensors. A camera is a sensor that picks up light, and a microphone is a sensor that picks up sound.\nGetting computers to 'see' and 'hear' well enough to actually be useful counts as one of the biggest things AI has done so far.\nHowever, the camera or microphone only gathers the raw data, so finding the patterns in that data is still the AI's job.",
          },
          {
            title: "Computer vision",
            text: "Computer vision is the kind of AI that pulls meaning out of photos and videos. It's the reason you can unlock your phone with your face, group pictures by who's in them, and copy text straight out of an image.\nIt learns the same way as any other machine learning system, which is from a lot of labeled examples. If you show it thousands of tagged photos, it figures out which patterns of pixels go with which tag.",
          },
          {
            title: "Speech recognition",
            text: "Speech recognition is AI that turns sound into written words. It's what powers voice assistants, captions, and transcripts of recorded lectures.\nIt's trained on audio clips that are matched with the correct text, so it learns what each sound is supposed to turn into.",
          },
          {
            title: "Where it goes wrong",
            text: "AI tends to struggle when real life doesn't look like its training data. Things like dim lighting, a noisy room, an unfamiliar accent, or a person from a group that wasn't represented well in the data can all lead to errors.\nIn a 2018 study, facial analysis programs got way more answers wrong for darker-skinned women than for lighter-skinned men. Part of the reason for this was that the test data was made up mostly of lighter-skinned people (Module 3 goes deeper on this).\nSo AI is really only good at 'seeing' and 'hearing' the kinds of things it was trained on.",
          },
        ],
      },
      {
        title: "Quiz 4",
        questions: [
          {
            question:
              "Which of these is a sensor an AI system could use to 'see'?",
            options: ["A camera", "A keyboard", "A monitor", "A speaker"],
            answer: 0,
            explain:
              "A camera captures images, and then a computer vision model searches them for patterns. Monitors and speakers are outputs and not sensors, so they can't 'see' anything.",
          },
          {
            question:
              "Why might a speech recognition tool make more errors in a loud room or with an accent it doesn't know?",
            options: [
              "The microphone shuts off when there's background noise",
              "It can only ever understand a single accent",
              "The sounds may not match the examples it was trained on",
              "It erases what it learned when things get too noisy",
            ],
            answer: 2,
            explain:
              "This is because AI does best on input that looks like its training data, so unfamiliar sounds or accents can end up throwing it off.",
          },
        ],
      },
    ],
  },

  // Module 2: Tools & Techniques
  {
    title: "Tools & Techniques",
    description:
      "Useful AI tools, how to write strong prompts, and smarter ways to study with AI.",
    lessons: [
      // Lesson 1
      // Sources:
      // - YouTube recommendation signals: https://support.google.com/youtube/answer/16089387?
      // - Netflix recommendation factors: https://help.netflix.com/en/node/100639/us
      // - Image generators trained on image-text pairs: https://arxiv.org/pdf/2309.10020
      // - ChatGPT is considered narrow AI (text-based chat): https://www.ibm.com/think/topics/artificial-intelligence-types_msm_moved
      {
        title: "Lesson 1: Types of AI Tools",
        slides: [
          {
            title: "Many tools, many jobs",
            text: "There isn't one single AI tool that does it all. Each one is built for a certain kind of job, so the first skill you need is matching the right tool to what you're doing.\nEven the chatbots we have today count as narrow AI, since they're designed mainly for text conversations and not really anything else.",
          },
          {
            title: "Words and code",
            text: "Chatbots and assistants: explain topics, help you brainstorm, quiz you, and give feedback on your drafts.\nTranslation tools: change text or speech from one language to another, although things like slang, jokes, and cultural meaning can get lost.\nCoding assistants: help you write computer programs and explain how they work.",
          },
          {
            title: "Pictures and sound",
            text: "Image generators: turn a written description into an image. They learn from huge collections of pictures that are paired with text.\nSpeech-to-text (transcription): turns spoken words into writing, like captions or a transcript of a lecture.\nText-to-speech: reads written words out loud (basically the opposite of speech-to-text).",
          },
          {
            title: "Recommendation systems",
            text: "These tools suggest videos, shows, and songs based on signals about what you do.\nYouTube says that its system uses things like your watch history, search history, and channel subscriptions.\nNetflix says that it also looks at the time of day, your language, your device, and how long you enjoyed a title.\nSince these systems shape so much of what you end up seeing, it's worth noticing how much of what you watch comes from suggestions instead of your own choices.",
          },
          {
            title: "Pick the tool by the job",
            text: "Before you open any tool, ask yourself:\n1. What exactly do I need done?\n2. Which kind of tool was built for that?\n3. How am I going to check the result?\nIf you start with the job first, choosing the tool gets a lot easier.",
          },
        ],
      },
      {
        title: "Quiz 1",
        questions: [
          {
            question:
              "You recorded a lecture in class and want a written copy of it. Which kind of AI tool fits best?",
            options: [
              "A text-to-speech tool",
              "A speech-to-text (transcription) tool",
              "An image generator",
              "A recommendation system",
            ],
            answer: 1,
            explain:
              "Speech-to-text tools listen to audio and type out the words, which is exactly what a transcript is. Text-to-speech is basically the opposite, since it reads written words out loud.",
          },
          {
            question:
              "Which of these does YouTube say its recommendation system uses?",
            options: [
              "Your home address",
              "The contacts list on your phone",
              "Your watch history and search history",
              "Your grades at school",
            ],
            answer: 2,
            explain:
              "YouTube lists watch history, search history, and channel subscriptions as some of its main signals.",
          },
        ],
      },

      // Lesson 2
      // Sources:
      // - Anthropic prompt engineering overview: https://docs.anthropic.com/claude/docs/prompt-engineering
      // - Be clear and direct: https://docs.anthropic.com/en/docs/be-clear-direct
      // - Six techniques (context, break into steps...): https://www-cdn.anthropic.com/62df988c101af71291b06843b63d39bbd600bed8.pdf
      // - Effective prompting techniques: https://www.anthropic.com/ai-fluency/deep-dive-2-effective-prompting-techniques
      {
        title: "Lesson 2: Writing Good Prompts",
        slides: [
          {
            title: "What is a prompt?",
            text: "A prompt is whatever instruction you give an AI tool.\nThe AI has no idea what class you're in, what grade you're in, or what you're into, so if you explain exactly what you want, the answer is going to be a lot better.\nAnthropic's guide has a quick test for this, which is to imagine handing your prompt to someone who knows nothing about the task. If they would be lost, then the AI probably will be too.",
          },
          {
            title: "Four parts of a strong prompt",
            text: "Task: the thing that you want done.\nContext: the topic, your grade level, or what you already know about it.\nFormat: a list, a short paragraph, a table, or steps.\nLimits: how long it should be and what tone it should use.",
          },
          {
            title: "Weak vs. strong",
            text: "Weak prompt: 'Tell me about volcanoes.'\nStrong prompt: 'Explain how volcanoes erupt in 5 short bullet points for a 7th grader. Use simple words and include one real example.'\nThe strong one spells out the topic, the audience, the format, and the length, which means the AI doesn't have to guess what you're actually looking for.",
          },
          {
            title: "More techniques",
            text: "Give examples: show a sample of the style that you're looking for.\nGive a role: 'Act as a friendly tutor who asks me one question at a time.'\nSplit big jobs into steps: brainstorm first, then outline, and then improve your own draft.",
          },
          {
            title: "Prompting is a conversation",
            text: "Your first prompt doesn't have to be perfect. If the reply is too long, too advanced, or off-topic, you can just follow up with something like:\n- 'Make that shorter.'\n- 'Explain the second point in simpler words.'\n- 'Give me a different example.'\nKeep in mind though that a great prompt doesn't make the answer true, so you still need to check it.",
          },
        ],
      },
      {
        title: "Quiz 2",
        questions: [
          {
            question: "Which prompt is most likely to get a useful answer?",
            options: [
              "Tell me everything about photosynthesis",
              "Photosynthesis",
              "Write a really good explanation of photosynthesis",
              "Explain photosynthesis in 4 bullet points for a 6th grader, using a simple analogy",
            ],
            answer: 3,
            explain:
              "It spells out the task, the audience, the format, and the style. The other ones leave the AI guessing about what you want, which usually ends up meaning a weaker answer.",
          },
          {
            question:
              "An AI gives you an answer that's too long and hard to follow. What's the best thing to do next?",
            options: [
              "Follow up and ask for a shorter answer in simpler words",
              "Open a new chat and type the exact same prompt",
              "Copy it anyway because the AI probably knows best",
              "Ask another AI the same question without changing it",
            ],
            answer: 0,
            explain:
              "Prompting is a back-and-forth, so the best move is to tell the AI exactly what you want it to change.",
          },
        ],
      },

      // Lesson 3
      // Sources:
      // - Lawyers sanctioned for fake ChatGPT cases: https://malaysia.news.yahoo.com/york-lawyers-sanctioned-using-fake-220310213.html (Reuters)
      //   and https://news.bloomberglaw.com/litigation/chatgpt-phony-legal-filing-case-gets-lawyers-a-5-000-fine
      // - Hallucinated facts, statistics, quotes, fake references: https://arxiv.org/pdf/2508.10272 (preprint)
      // - Teachers let AI errors stand more often: https://www.brookings.edu/articles/making-ai-work-for-schools
      // - Lateral reading: https://library.queens.edu/misinformation-on-social-media/evaluating-sources
      //   and https://www.aft.org/ae/spring2025/caulfield_wineburg
      // - SIFT: https://depts.washington.edu/learncip/sift
      {
        title: "Lesson 3: Checking AI's Work",
        slides: [
          {
            title: "AI makes mistakes",
            text: "AI tools are fast, but they're definitely not perfect. They can come up with false facts, wrong statistics, made-up quotes, and even references to sources that don't exist at all.\nIn one real court case, two New York lawyers were sanctioned and fined $5,000 after turning in a legal brief that had six fake case citations from ChatGPT in it. One of them said that he didn't know ChatGPT could make things up.",
          },
          {
            title: "People trust AI too easily",
            text: "AI answers usually sound sure of themselves, which makes it hard to notice when something is off.\nIn one experiment that the Brookings Institution described, teachers let serious mistakes slide more often when they thought the mistake came from AI than when it was labeled as a person's work.\nSo you should always check, even if something sounds really smart.",
          },
          {
            title: "Lateral reading",
            text: "Professional fact-checkers use a technique called lateral reading. Instead of only studying one source by itself, they step away from it and open new tabs in order to find out what other sources are saying about it.\nIf other reputable sources aren't reporting the same claim, you should be careful with it.",
          },
          {
            title: "SIFT: four moves",
            text: "S: Stop. Hold off on reacting or sharing until you know what you're actually looking at.\nI: Investigate the source. Who is behind it?\nF: Find better coverage. What are other trusted sources saying?\nT: Trace claims, quotes, and media back to where they originally came from.",
          },
          {
            title: "Your checking routine",
            text: "1. Pick out the facts, numbers, names, and quotes that matter the most.\n2. Look up each one in a trustworthy source, like a textbook, a library database, or a government or university website.\n3. Track down the original of any quote, study, or link. If you can't find it, don't use it.\n4. Redo any math yourself.\nBasically, an AI answer is like a first draft that you still have to check before you trust it.",
          },
        ],
      },
      {
        title: "Quiz 3",
        questions: [
          {
            question:
              "An AI gives you a statistic for your science report. What should your next step be?",
            options: [
              "Find the statistic in a reliable source to confirm it",
              "Use it because it has a specific number",
              "Ask the same AI whether it's sure",
              "Round it so it's close enough either way",
            ],
            answer: 0,
            explain:
              "AI can come up with exact-sounding numbers that are completely wrong, so you should confirm important facts in a reliable source before you use them.",
          },
          {
            question: "What does 'lateral reading' mean?",
            options: [
              "Skimming a page fast from top to bottom",
              "Reading only the first search result",
              "Reading the whole source carefully before judging it",
              "Leaving a source to see what other sources say about it",
            ],
            answer: 3,
            explain:
              "Fact-checkers figure out a source by looking at other sources, instead of only looking at the original page.",
          },
        ],
      },

      // Lesson 4
      // Sources:
      // - Practice testing beats restudying (the 'testing effect'): https://pmc.ncbi.nlm.nih.gov/articles/PMC10381660
      // - Retrieval practice, open-book is still better than rereading; short-answer may beat multiple choice: https://www.cmu.edu/teaching/resources/instructionalstrategies/activelearningstrategies/retrievalpractice/
      // - Time spent rereading is better spent on retrieval: https://www.purdue.edu/newsroom/research/2011/110120KarpickeScience.html
      // - Hallucination risk (check AI explanations): https://arxiv.org/pdf/2508.10272 (preprint)
      {
        title: "Lesson 4: Study Smarter with AI",
        slides: [
          {
            title: "Rereading is not enough",
            text: "A lot of students study by reading their notes over and over again. However, research on the 'testing effect' shows that quizzing yourself builds long-term memory better than just restudying does.\nA Purdue researcher put it this way: the time students spend rereading would be better spent practicing retrieval, like testing themselves.\nAI can actually help with this, as long as you use it the right way.",
          },
          {
            title: "Let AI quiz you",
            text: "Try a prompt like this:\n'Ask me 5 short-answer questions about the water cycle for a 7th grader. Wait for my answer after each one, then tell me what I missed.'\nCarnegie Mellon's teaching center says that short-answer questions can work better than multiple choice for retrieval practice, and that feedback helps too.\nThe most important part is trying to answer each one from memory before you look anything up.",
          },
          {
            title: "Explain it back",
            text: "Have the AI explain a hard idea in simpler words or with an analogy. Then close the chat and try to explain it again in your own words.\nAfter that, you can ask the AI to point out anything that you got wrong or left out.",
          },
          {
            title: "Smart limits",
            text: "AI explanations can have mistakes in them, so double-check the key facts in your textbook or notes.\nDon't have AI do the assignment for you, because that skips the exact practice that is helping you learn in the first place.\nAlso, make sure to stick to your teacher's rules about AI. The point is to use it for practice and to check your understanding, so you still have to do the thinking yourself.",
          },
        ],
      },
      {
        title: "Quiz 4",
        questions: [
          {
            question:
              "Which way of studying with AI is most likely to help you remember?",
            options: [
              "Have it write a summary, then reread it several times",
              "Have it make flashcards and read both sides",
              "Have it ask you questions, answer from memory, then check your answers",
              "Ask it to do your homework and study what it wrote",
            ],
            answer: 2,
            explain:
              "Trying to pull information out of your memory (retrieval practice) builds stronger memory than rereading or just reading through answers does.",
          },
          {
            question:
              "An AI explains a science idea to you. What should you do before you rely on it?",
            options: [
              "Trust it because the explanation was clear",
              "Check the key facts in your textbook or notes",
              "Ask the AI to explain it one more time",
              "Skip checking since it was only for studying",
            ],
            answer: 1,
            explain:
              "AI can say false things with confidence, so double-check the important stuff. An explanation can be really clear and still be wrong.",
          },
        ],
      },
    ],
  },

  // Module 3: Ethical AI
  {
    title: "Ethical AI",
    description:
      "Academic integrity, bias, deepfakes, and keeping your personal information safe.",
    lessons: [
      // Lesson 1
      // Sources:
      // - Gender Shades study: https://news.mit.edu/2018/study-finds-gender-skin-type-bias-artificial-intelligence-systems-0212
      //   and https://www.media.mit.edu/projects/gender-shades/press-kit/
      // - Amazon recruiting tool: https://www.technologyreview.com/2018/10/10/139858/
      //   and https://www.euronews.com/2018/10/10/amazon-scraps-secret-ai-recruiting-tool-that-showed-bias-against-women (Reuters)
      //   and https://www.rnz.co.nz/news/world/368488/amazon-scraps-sexist-ai-recruiting-tool
      // - Humans in the loop: https://www.edweek.org/technology/education-dept-teachers-must-be-central-to-unlocking-how-ai-can-improve-learning/2023/05
      {
        title: "Lesson 1: Bias and Fairness",
        slides: [
          {
            title: "What is AI bias?",
            text: "AI bias is when a system's results are less accurate or less fair for certain groups of people.\nThis usually isn't because the computer has anything against anyone. It comes from the data that the system learned from and from how it was tested.\nData is created by people, and because of this it can easily end up being incomplete or unbalanced.",
          },
          {
            title: "Example: facial analysis",
            text: "In 2018, researchers from MIT and Stanford tested three commercial facial analysis programs.\nThe programs had an error rate of 0.8 percent for light-skinned men but up to 34.7 percent for dark-skinned women, which is a massive gap.\nPart of the problem was the data, since the researchers found that popular face benchmarks were overwhelmingly made up of lighter-skinned faces.\nKeep in mind that this research is from 2018 and the companies said they were working on fixes, so look for newer tests of any system that you rely on.",
          },
          {
            title: "Example: a hiring tool",
            text: "Amazon built an experimental tool in order to rate job applicants. It learned from 10 years of résumés, and most of them were sent in by men.\nBecause of this, the system taught itself that male candidates were better. It marked down résumés that had the word 'women's' in them and downgraded graduates of two all-women's colleges.\nAmazon said that recruiters never used the tool to evaluate candidates, while Reuters reported that recruiters did look at its recommendations but didn't rely on them alone.",
          },
          {
            title: "What helps",
            text: "- Train on data that represents a lot of different kinds of people.\n- Test AI across different groups both before and after it's put to use.\n- Leave important decisions to people, which the U.S. Department of Education calls keeping 'humans in the loop.'\nSince AI can absorb the gaps and unfairness in its data, people need to keep testing it and stay in control of it.",
          },
        ],
      },
      {
        title: "Quiz 1",
        questions: [
          {
            question: "What is one main reason an AI system can end up biased?",
            options: [
              "It was trained on too much data",
              "It decides by itself to dislike certain people",
              "Its training data was incomplete or unbalanced",
              "It was hooked up to the internet",
            ],
            answer: 2,
            explain:
              "AI picks up patterns from its data. If that data leaves certain groups out or reflects unfair decisions from the past, then the AI can end up repeating those same problems.",
          },
          {
            question:
              "In the 2018 facial analysis study, which group had the highest error rate?",
            options: [
              "Light-skinned men",
              "Dark-skinned women",
              "Dark-skinned men",
              "Light-skinned women",
            ],
            answer: 1,
            explain:
              "Errors were as low as 0.8 percent for light-skinned men but went all the way up to 34.7 percent for dark-skinned women.",
          },
        ],
      },

      // Lesson 2
      // Sources:
      // - Chats may be used for training: https://hai.stanford.edu/news/be-careful-what-you-tell-your-ai-chatbot
      // - Assume chats aren't private: https://www.inside.unsw.edu.au/campus-life/make-sure-your-data-safe-in-chatbot-conversations
      // - Temporary chat and opting out: https://www.mozillafoundation.org/en/privacynotincluded/articles/how-to-protect-your-privacy-from-chatgpt-and-other-ai-chatbots/
      // - What not to share: https://pirg.org/newjersey/center/resources/chatgpt-privacy/
      // - Age limits (UNESCO suggested considering 13): https://news.un.org/en/story/2023/09/1140477
      // - Voice cloning scams: https://consumer.ftc.gov/node/80688 and https://consumer.ftc.gov/scams/family-emergency-scams
      // - Deepfakes (FBI IC3): https://www.ic3.gov/Outreach/Brochures/2025-ABA-Foundation-Deep-Fake-Infographic.pdf
      //   and https://www.ic3.gov/PSA/2026/PSA260720
      {
        title: "Lesson 2: Privacy and Safety",
        slides: [
          {
            title: "Treat chats like a public place",
            text: "Anything that you type into an AI tool could be saved, read by people at the company, or used to train the AI, depending on the company and your settings.\nA Stanford study group found that six leading U.S. AI companies use what people type into chats to improve their models, and it recommends opting out of training whenever you can.\nOne university gives a pretty safe rule, which is to assume these conversations aren't private. Settings change a lot though, so check the tool's current privacy page.",
          },
          {
            title: "Keep these private",
            text: "- Your full name, home address, and phone number\n- Your school's name and your schedule\n- Passwords and login codes\n- Health information\n- Other people's personal details or photos\nFor example, instead of typing 'I'm Maya Lopez at Oak Street Middle School,' you can just say 'I'm a 7th grader' and it will work just as well.",
          },
          {
            title: "Deepfakes and voice cloning",
            text: "Deepfakes are photos, videos, or audio that were made or changed by AI in order to look real, and criminals use them to get people to trust them.\nVoice cloning is one example of this. The FTC explains that a scammer only needs a short clip of someone's voice, which they can get from something that was posted online.\nThe FTC's advice is to not trust the voice, and to call the person back at a number that you know is actually theirs.",
          },
          {
            title: "Spot the scam signs",
            text: "- Pressure to hurry: 'Do it right now!'\n- Requests to wire money, send cryptocurrency, or buy gift cards and read off the numbers\n- A message that is meant to scare or shock you\nThe FBI says that scammers count on fear, urgency, and high-tech tricks like AI-generated video in order to seem believable.\nIf you notice any of these, stop and check with a trusted adult or a reliable source first.",
          },
          {
            title: "Age rules",
            text: "A lot of AI tools have a minimum age. UNESCO's guidance for schools suggested that governments consider an age limit of 13 for AI use in classrooms.\nAsk a teacher or parent before you make an account.\nIn general, share as little personal information as you can, and double-check anything that seems too shocking or too good to be true.",
          },
        ],
      },
      {
        title: "Quiz 2",
        questions: [
          {
            question:
              "Which of these should you NOT type into a public AI chatbot?",
            options: [
              "Your grade level, like 'I'm in 8th grade'",
              "The topic of your history project",
              "A paragraph from your own draft for feedback",
              "Your home address and a password",
            ],
            answer: 3,
            explain:
              "Addresses and passwords are private, and you can't be sure how a chatbot stores or uses what you type. Your grade level or project topic doesn't really identify you, so sharing those is fine.",
          },
          {
            question:
              "A caller sounds exactly like your cousin and begs you to buy gift cards right away. What's the best move?",
            options: [
              "Hang up and call your cousin back on a number you already know",
              "Buy the gift cards fast in case it's a real emergency",
              "Text the number that called you to confirm, then buy the cards",
              "Trust the voice since it sounds exactly like them",
            ],
            answer: 0,
            explain:
              "Voices can be cloned with AI, so check using a number that you already trust. Being asked for gift cards is also a big scam sign by itself.",
          },
        ],
      },

      // Lesson 3
      // Sources:
      // - Educator-led, ethical, teach students to evaluate and appropriately use AI: https://www.nd.gov/dpi/sites/www/files/documents/Academic%20Support/Using%20Federal%20Funds%20to%20Support%20AI%20in%20Education.pdf
      //   and https://www.ed.gov/about/news/press-release/us-department-of-education-issues-guidance-artificial-intelligence-use-schools-proposes-additional-supplemental-priority
      // - AI detectors can falsely accuse students: https://www.edweek.org/technology/need-guidance-on-how-to-avoid-ai-pitfalls-new-resources-aim-to-help-schools/2024/11
      // - Long-term effects on learning remain uncertain: https://www.brookings.edu/articles/making-ai-work-for-schools
      {
        title: "Lesson 3: Using AI Honestly",
        slides: [
          {
            title: "AI should support learning",
            text: "Guidance from the U.S. Department of Education says that AI use in schools should be educator-led and ethical, which includes teaching students to evaluate and appropriately use AI. It also says that AI is supposed to support educators and not replace them.\nThe same idea goes for students too, meaning AI should help you learn, it shouldn't do the learning for you.\nAssignments are practice. If AI does the work for you, you might still get a grade, but you end up skipping the actual learning part.",
          },
          {
            title: "Honest uses",
            text: "- Follow your class rules. Teachers and schools are the ones who decide when AI is allowed, so if you're unsure, ask first.\n- Be upfront about it. Say how you used AI, like for brainstorming, checking grammar, or explaining a hard idea.\n- Use it to learn by asking for practice questions, simpler explanations, or feedback on your own draft.",
          },
          {
            title: "Dishonest uses",
            text: "- Turning in AI-written work as if you wrote it yourself\n- Using AI on a test or quiz when it's not allowed\n- Making up quotes, sources, or images in order to mislead people\nAlso, if you use AI output that ends up being wrong or unfair, you are still the one responsible for it (you can't just blame the tool).",
          },
          {
            title: "About 'AI detectors'",
            text: "Don't assume that an AI detector can prove anything. The Department of Education's AI resources go over some tricky issues, including detection tools that may wrongly accuse students of plagiarism.\nBecause of this, hang on to your notes and drafts so that you can show your own work, and be upfront about how you used AI.",
          },
          {
            title: "A test for yourself",
            text: "Researchers are still figuring out how AI affects students. The Brookings Institution says that the long-term effects on learning, critical thinking, creativity, and relationships are still uncertain.\nHere is an easy test you can do: could you explain your work out loud, in your own words, without the AI? If not, you probably haven't actually learned it yet.\nWhen you're unsure, ask your teacher and be honest about how you used it.",
          },
        ],
      },
      {
        title: "Quiz 3",
        questions: [
          {
            question:
              "Your teacher hasn't said whether AI is allowed on an assignment. What's the best choice?",
            options: [
              "Use it and don't mention it",
              "Ask your teacher before using it",
              "Use it only for the hardest parts",
              "Assume it's fine because other classes allow it",
            ],
            answer: 1,
            explain:
              "Rules about AI are different from class to class, so asking first keeps you honest and keeps you from breaking a rule by accident.",
          },
          {
            question:
              "If your teacher allows AI, what's the most honest way to use it?",
            options: [
              "Ask it to quiz you, check your own answers, and be upfront about how you used it",
              "Have it write the assignment, then swap a few words so it sounds like you",
              "Use it on a test as long as you double-check the answers",
              "Use a source the AI suggested without reading it first",
            ],
            answer: 0,
            explain:
              "Using AI to practice and get feedback on your own work, while being upfront about it, keeps you honest and still helps you actually learn.",
          },
        ],
      },

      // Lesson 4
      // Sources:
      // - MLA: cite when you paraphrase, quote, or use AI content; don't treat AI as an author: https://guides.library.brandeis.edu/citeai/mla
      //   and https://info.library.okstate.edu/AI/MLA and https://style.mla.org/citing-generative-ai/
      // - MLA template (prompt, tool, version, company, date, URL): https://open.maricopa.edu/mlainminutes9thedition/?p=456
      // - APA: disclose AI use and cite the chat or tool: https://apastyle.apa.org/blog/cite-generative-ai-references
      // - Acknowledge process uses like brainstorming or proofreading: https://guides.library.unr.edu/apacitation/generativeai
      // - Check with your instructor; AI can create fake citations: https://open.maricopa.edu/apainminutes/chapter/generative-ai-and-citation/
      {
        title: "Lesson 4: Giving Credit and Citing AI",
        slides: [
          {
            title: "Why giving credit is important",
            text: "Giving credit shows readers where ideas, words, and images came from. It lets them check your work, and it also keeps you honest.\nThat rule doesn't change when AI helps you. If you use words, ideas, or images that an AI made, you should say so.",
          },
          {
            title: "When to cite AI",
            text: "MLA style (which is one of the most common in schools) says to cite a generative AI tool any time you paraphrase, quote, or include something it made, whether that is text, images, or data.\nAPA style says that if you used AI while writing, you will usually need to disclose it and cite the chat or tool.\nEither way, use whatever style your teacher asks for.",
          },
          {
            title: "What a citation includes",
            text: "In MLA, the AI isn't treated as an author. The citation starts with a description of your prompt, and then lists the tool, its version, the company behind it, the date the content was generated, and a link.\nThe pattern looks like this: 'Your prompt' prompt. Tool name, version, company, date, link.\nIf you aren't sure which version you used, you can just ask the chatbot.",
          },
          {
            title: "Using AI for help with the process",
            text: "If AI only helped with the process, like brainstorming, outlining, or proofreading, then you might not need a citation. However, some guides still suggest acknowledging it somewhere, like in a note.\nCheck with your teacher, since the rules can be different from class to class.",
          },
          {
            title: "Don't trust AI's sources",
            text: "AI tools can make up fake citations. They can also cite a real source but get what it says wrong, which is kind of worse because it's harder to catch.\nNever use a source that an AI gives you until you have found it and read it yourself.\nSo basically, give credit and check every source, and if you're not sure what style to use just ask your teacher.",
          },
        ],
      },
      {
        title: "Quiz 4",
        questions: [
          {
            question:
              "You quote a paragraph that an AI chatbot wrote in your essay. What should you do?",
            options: [
              "List the AI as the author in your works cited",
              "Put it in quotation marks but skip the citation",
              "Cite the AI tool in the style your teacher requires",
              "Leave it out of your works cited because AI isn't a real person",
            ],
            answer: 2,
            explain:
              "Style guides like MLA and APA say to credit AI content that you quote, paraphrase, or include. In MLA though, the AI isn't listed as the author.",
          },
          {
            question:
              "An AI chatbot gives you a list of sources for your report. What's the best next step?",
            options: [
              "Copy the list into your works cited",
              "Check that each source has an author and a date, then use it",
              "Ask the AI to confirm the sources are correct",
              "Find and read each source yourself to make sure it's real and says what the AI claims",
            ],
            answer: 3,
            explain:
              "AI can make up citations or describe real sources wrong, and a fake citation can still have an author and a date. Because of this, you need to check each one yourself.",
          },
        ],
      },
    ],
  },
];
