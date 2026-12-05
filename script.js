// all the quiz questions
var questions = [
  {
    question: "Which of these best describes digital citizenship?",
    correct: "Using technology responsibly and respectfully",
    wrong: ["Using the internet only for games","Owning many digital devices","Posting every day"],
    explanation: "Digital citizenship means using technology safely, ethically, and responsibly."
  },
  {
    question: "Your posts, searches, and comments add up to a \"digital footprint\". What does that term mean?",
    correct: "The trail of information left by online activities",
    wrong: ["The physical size of a computer","The number of apps installed","A computer's battery level"],
    explanation: "Posts, comments, searches, and other online activities can leave a digital footprint."
  },
  {
    question: "A classmate shares a false story without realizing it's untrue. What is this called?",
    correct: "False or inaccurate information shared online",
    wrong: ["Verified information from a reliable source","A secure password","A software update"],
    explanation: "Misinformation is inaccurate information, regardless of whether it was shared intentionally."
  },
  {
    question: "Someone makes up a fake story on purpose to fool people. What is this called?",
    correct: "False information deliberately spread to mislead people",
    wrong: ["An accidental spelling mistake","A verified news report","A private message"],
    explanation: "Disinformation is intentionally created or shared to deceive."
  },
  {
    question: "You get an email pretending to be your bank and asking for your login. What is this an example of?",
    correct: "A deceptive attempt to steal personal information",
    wrong: ["A method of improving internet speed","A computer cleaning process","A harmless online game"],
    explanation: "Phishing often uses fake messages or websites to steal information."
  },
  {
    question: "Which password choice is the safest?",
    correct: "A long, unique password that is difficult to guess",
    wrong: ["Your birthday","Your first name","The word password"],
    explanation: "Strong passwords should be difficult to guess and unique for each account."
  },
  {
    question: "Complete the sentence: Multi-factor authentication means...",
    correct: "Using more than one verification method to access an account",
    wrong: ["Using the same password twice","Sharing a password with friends","Logging in without verification"],
    explanation: "Multi-factor authentication adds another layer of account security."
  },
  {
    question: "A friend asks for your account password \"just to borrow it\". Why is saying no the smart choice?",
    correct: "Others could access your accounts without permission",
    wrong: ["Passwords become shorter","The internet becomes slower","It deletes your account"],
    explanation: "Keeping passwords private helps protect your accounts."
  },
  {
    question: "A message from an unknown sender has a strange link in it. What is the best move?",
    correct: "Avoid clicking it and verify the sender",
    wrong: ["Click it immediately","Enter your password","Forward it to everyone"],
    explanation: "Suspicious links may lead to phishing or malicious websites."
  },
  {
    question: "Which of the following should you keep private online?",
    correct: "Your home address and login credentials",
    wrong: ["A public hobby","A general school topic","A public event announcement"],
    explanation: "Sensitive personal information can be misused if exposed."
  },
  {
    question: "Someone opens an account using your name and details without asking. What is this crime called?",
    correct: "Using another person's personal information without permission",
    wrong: ["Creating a new username","Changing a profile picture","Deleting an old post"],
    explanation: "Identity theft involves using someone else's identifying information unlawfully."
  },
  {
    question: "Complete the sentence: Responsible posting means...",
    correct: "Thinking about the consequences before publishing content",
    wrong: ["Posting everything immediately","Sharing private information","Posting rumors"],
    explanation: "Think before posting because online content can spread widely."
  },
  {
    question: "You want to post a photo of your friend. What should you do first?",
    correct: "Ask for their permission",
    wrong: ["Post it without telling them","Edit it to embarrass them","Send it to strangers"],
    explanation: "Respect people's privacy and consent before sharing their images."
  },
  {
    question: "\"Netiquette\" is a mix of \"net\" and \"etiquette\". What does it refer to?",
    correct: "Guidelines for respectful behavior online",
    wrong: ["A type of computer virus","A social media password","An internet connection"],
    explanation: "Netiquette means appropriate and respectful online communication."
  },
  {
    question: "You disagree with someone's comment. What is the best way to reply?",
    correct: "Discuss the issue calmly and respectfully",
    wrong: ["Insult the other person","Threaten them","Publish their private details"],
    explanation: "Respectful disagreement focuses on ideas rather than personal attacks."
  },
  {
    question: "You see classmates attacking someone in a group chat. What should you do?",
    correct: "Support the target and report the harmful behavior",
    wrong: ["Join the bullying","Repost the insults","Encourage more harassment"],
    explanation: "Supporting the target and reporting abuse can help stop cyberbullying."
  },
  {
    question: "A student copies a paragraph from a website without saying where it came from. What is this called?",
    correct: "Using another person's work without proper acknowledgment",
    wrong: ["Citing a source","Writing original content","Sharing a permitted link"],
    explanation: "Plagiarism involves presenting someone else's work or ideas as your own."
  },
  {
    question: "Give one good reason to cite your sources in a project.",
    correct: "To acknowledge creators and identify where information came from",
    wrong: ["To make an assignment longer","To hide copied work","To avoid reading sources"],
    explanation: "Citations give credit and help readers locate the original material."
  },
  {
    question: "Which of these does copyright generally protect?",
    correct: "Qualifying original creative works",
    wrong: ["Every idea without exception","All facts and concepts","Every internet comment automatically"],
    explanation: "Copyright protects original creative expression under applicable law."
  },
  {
    question: "You find a photo marked with a Creative Commons license. What does that tell you?",
    correct: "A license that allows specified uses of creative work",
    wrong: ["A computer virus","A password manager","A private social network"],
    explanation: "Creative Commons licenses explain permissions for using creative works."
  },
  {
    question: "Which of these is a reliable source of information?",
    correct: "A source with credible evidence and verifiable information",
    wrong: ["An anonymous rumor","A suspicious forwarded message","A headline with no source"],
    explanation: "Reliable sources provide evidence that can be checked."
  },
  {
    question: "You read a shocking news story. How can you check whether it's true?",
    correct: "Compare it with multiple credible sources",
    wrong: ["Trust the first comment","Share it immediately","Judge it by its headline alone"],
    explanation: "Comparing credible sources helps verify information."
  },
  {
    question: "A headline says \"You won't BELIEVE what happened next!\" What is this kind of content called?",
    correct: "Content designed mainly to attract clicks using sensational claims",
    wrong: ["A verified academic article","A secure login page","A privacy setting"],
    explanation: "Clickbait often uses exaggerated or misleading headlines to attract attention."
  },
  {
    question: "If you only see opinions that match your own online, you may be stuck in what?",
    correct: "An environment where people mainly encounter views similar to their own",
    wrong: ["A website that checks every fact","A secure messaging feature","A computer storage device"],
    explanation: "Echo chambers can limit exposure to different perspectives."
  },
  {
    question: "Which term describes personalized feeds that may limit what you see?",
    correct: "Personalized content that may limit what information a person sees",
    wrong: ["A type of antivirus","A password requirement","A physical screen protector"],
    explanation: "Algorithms may personalize content and narrow a user's information exposure."
  },
  {
    question: "When people say \"the algorithm picked this video for me\", what is the algorithm?",
    correct: "A set of rules used to process or rank content",
    wrong: ["A physical keyboard","A computer virus","A user password"],
    explanation: "Algorithms help platforms organize and recommend content."
  },
  {
    question: "Why does your feed keep suggesting posts you might like?",
    correct: "To personalize what users see based on various signals",
    wrong: ["To guarantee every post is true","To remove all advertisements","To prevent users from logging in"],
    explanation: "Recommendation systems often use activity and other signals to select content."
  },
  {
    question: "Which tool lets you control who can see or interact with your content?",
    correct: "A control that manages who can see or interact with your content",
    wrong: ["A tool for increasing screen brightness","A type of password","A computer's operating system"],
    explanation: "Privacy settings help manage the visibility of your account and content."
  },
  {
    question: "A flashlight app asks to see your contacts. Why should you review app permissions?",
    correct: "To limit access to information and features an app does not need",
    wrong: ["To allow every app access","To increase advertisements","To make passwords public"],
    explanation: "Grant apps only the permissions appropriate for their functions."
  },
  {
    question: "A company announces that hackers got into its database. What is this called?",
    correct: "An incident where protected information is exposed or accessed improperly",
    wrong: ["A normal software update","A successful password change","A public announcement"],
    explanation: "A data breach can expose personal or confidential information."
  },
  {
    question: "You discover that someone else has logged into your account. What should you do?",
    correct: "Change credentials and secure the account immediately",
    wrong: ["Ignore the warning","Share the account publicly","Disable all security features"],
    explanation: "Secure the account, review activity, and follow the service's recovery steps."
  },
  {
    question: "Look at the address of a website. What commonly shows the connection is secure?",
    correct: "HTTPS in the website address",
    wrong: ["A large number of advertisements","A colorful background","A popular username"],
    explanation: "HTTPS encrypts data in transit between the browser and website."
  },
  {
    question: "You're at a cafe using the free Wi-Fi. Which choice is the safest?",
    correct: "Use secure connections and avoid sensitive activity on untrusted networks",
    wrong: ["Assume every network is safe","Share your login details","Turn off device security"],
    explanation: "Untrusted networks can pose risks; use secure connections and caution."
  },
  {
    question: "A message says your files are locked until you pay. Which kind of malware is this?",
    correct: "Malware that locks or encrypts data and demands payment",
    wrong: ["A tool for editing photos","A secure messaging app","A normal system update"],
    explanation: "Ransomware may prevent access to files and demand a ransom."
  },
  {
    question: "Your device keeps asking you to update. Why is that a good idea?",
    correct: "Updates can fix security vulnerabilities and bugs",
    wrong: ["Updates always remove passwords","Updates make all data public","Updates prevent all internet use"],
    explanation: "Security updates help protect devices from known vulnerabilities."
  },
  {
    question: "Your phone breaks, but your photos are safe because you copied them somewhere else. What is that copy called?",
    correct: "A separate copy of data that can be used for recovery",
    wrong: ["A social media reaction","A password hint","A browser advertisement"],
    explanation: "Backups help recover information if the original is lost or damaged."
  },
  {
    question: "Which habit helps you manage your screen time?",
    correct: "Set reasonable limits and take regular breaks",
    wrong: ["Ignore sleep to stay online","Use devices during every activity","Avoid all physical movement"],
    explanation: "Balanced screen use includes breaks, sleep, and other responsibilities."
  },
  {
    question: "Why should you avoid staying up all night on your devices?",
    correct: "Adequate sleep supports health and concentration",
    wrong: ["Sleep makes passwords weaker","Sleep deletes online accounts","Sleep prevents all cyberbullying"],
    explanation: "Healthy sleep supports physical and mental functioning."
  },
  {
    question: "A comment online makes you really angry. What is a good first step?",
    correct: "Pause and consider a calm response or disengage",
    wrong: ["Immediately insult the author","Share it without reading","Encourage others to attack"],
    explanation: "Pausing can help prevent impulsive and harmful reactions."
  },
  {
    question: "Which type of comment is respectful?",
    correct: "A comment that expresses an idea without insulting others",
    wrong: ["A personal attack","A threat","A rumor about someone"],
    explanation: "Respectful comments communicate ideas without harassment."
  },
  {
    question: "Someone keeps posting just to make people angry. What are they often called?",
    correct: "A person who posts to provoke or disrupt others",
    wrong: ["A verified news source","A security update","A privacy setting"],
    explanation: "Online trolling often aims to provoke emotional reactions."
  },
  {
    question: "A person posts a stranger's home address and phone number online without permission. What is this called?",
    correct: "Publishing someone's private identifying information without permission",
    wrong: ["Creating a strong password","Checking a source","Updating an application"],
    explanation: "Doxxing can expose personal information and endanger someone's privacy."
  },
  {
    question: "You find an account using your name and photos. What should you do?",
    correct: "Report it through the platform and warn contacts safely",
    wrong: ["Give it your password","Publish your private ID","Threaten the account"],
    explanation: "Use platform reporting tools and protect your information."
  },
  {
    question: "Complete the sentence: Online consent means...",
    correct: "Permission given before a digital action involving another person",
    wrong: ["Assuming everyone agrees","Sharing all messages","Ignoring privacy choices"],
    explanation: "Consent means respecting another person's permission and boundaries."
  },
  {
    question: "Telling the whole internet your address, schedule, and plans is an example of what?",
    correct: "Revealing more personal information online than is appropriate or safe",
    wrong: ["Using a privacy setting","Citing a source","Reading an article"],
    explanation: "Oversharing can expose information that may be misused."
  },
  {
    question: "Why should you pause before tagging a friend in a post?",
    correct: "The tag may reveal their identity, activity, or location",
    wrong: ["Tags always hide information","Tags erase digital footprints","Tags make accounts private"],
    explanation: "Tags can expose information or connect people to content."
  },
  {
    question: "A photo app records where each picture was taken. What is this kind of data called?",
    correct: "Information about a device or person's geographic location",
    wrong: ["A password format","A social media filter","A type of copyright"],
    explanation: "Geolocation can identify or estimate where someone is."
  },
  {
    question: "Why can sharing your live location be risky?",
    correct: "It may reveal where you live, study, or travel",
    wrong: ["It always improves passwords","It deletes personal data","It prevents account theft"],
    explanation: "Location details can create privacy and safety risks."
  },
  {
    question: "You delete an embarrassing post. Could copies of it still exist?",
    correct: "Yes, others may have saved or captured copies",
    wrong: ["No, deletion removes every copy","Only for one second","Deletion erases the internet"],
    explanation: "Screenshots, downloads, and reposts may remain after deletion."
  },
  {
    question: "You get a message saying you won a prize, but you must pay a fee to claim it. What is the warning sign?",
    correct: "A request for payment or sensitive details to claim a prize",
    wrong: ["Clear official rules","A verified organization","No request for private information"],
    explanation: "Fake prize offers often ask victims to pay or disclose sensitive information."
  },
  {
    question: "An email with an attachment arrives from someone you don't recognize. What should you do?",
    correct: "Verify the sender before opening it",
    wrong: ["Open it immediately","Forward it to strangers","Disable security tools"],
    explanation: "Unexpected attachments may contain malware or malicious links."
  },
  {
    question: "You see a QR code on a poster. What is a safe practice?",
    correct: "Check the destination before opening the link",
    wrong: ["Scan every code without checking","Enter passwords on any page","Ignore the website address"],
    explanation: "QR codes can hide links, so verify the destination before proceeding."
  },
  {
    question: "Why should you check a website's address before typing in your password?",
    correct: "To avoid entering credentials on a fake or misleading site",
    wrong: ["To make the page colorful","To increase followers","To remove all cookies"],
    explanation: "Fake websites can imitate legitimate services to steal credentials."
  },
  {
    question: "Why is it smart to read an app's terms and privacy information?",
    correct: "To understand permissions, data practices, and service conditions",
    wrong: ["To make the app run faster","To guarantee all content is true","To increase screen brightness"],
    explanation: "Reviewing these details helps you make informed choices."
  },
  {
    question: "You use AI to help with an assignment. What is the responsible way to handle its content?",
    correct: "Check accuracy and disclose or credit it when appropriate",
    wrong: ["Assume every output is correct","Use it to impersonate people","Publish private data in prompts"],
    explanation: "AI output may contain errors and should be used thoughtfully."
  },
  {
    question: "A video shows a famous person saying something shocking, but it was made by a computer. What is this called?",
    correct: "Synthetic or altered media that imitates a person's appearance or voice",
    wrong: ["A normal text message","A secure password","A computer backup"],
    explanation: "Deepfakes can make manipulated audio or video appear authentic."
  },
  {
    question: "You see a video that seems unbelievable. How should you evaluate it?",
    correct: "Look for context and verify through trustworthy sources",
    wrong: ["Believe it immediately","Share it without checking","Judge only by its popularity"],
    explanation: "Media can be manipulated, so corroborate important claims."
  },
  {
    question: "Someone only reads articles that agree with what they already believe. What is this habit called?",
    correct: "Favoring information that supports existing beliefs",
    wrong: ["Checking different sources","Changing a password","Taking a screen break"],
    explanation: "Confirmation bias can affect how people evaluate online information."
  },
  {
    question: "A post is labeled \"sponsored\". What does that mean?",
    correct: "Content promoted or paid for by an advertiser or sponsor",
    wrong: ["Every personal comment","A private password","A system error"],
    explanation: "Sponsored content is promotional and should be identified appropriately."
  },
  {
    question: "Why should influencers say when a post is paid for?",
    correct: "To make paid relationships transparent to audiences",
    wrong: ["To hide advertising","To guarantee every product works","To remove comments"],
    explanation: "Disclosure helps audiences recognize promotional content."
  },
  {
    question: "Which action helps build a positive digital reputation?",
    correct: "Share thoughtful content and treat others respectfully",
    wrong: ["Post rumors","Harass other users","Publish private information"],
    explanation: "Responsible online behavior supports a positive reputation."
  },
  {
    question: "Before posting about your school or workplace, what should you consider?",
    correct: "Whether the content is appropriate and reveals confidential information",
    wrong: ["Whether it contains a password","Whether it insults someone","Whether it exposes private records"],
    explanation: "Avoid sharing confidential or inappropriate information."
  },
  {
    question: "Why do many videos include captions?",
    correct: "They provide text for spoken content and can aid accessibility",
    wrong: ["They delete the audio","They make videos private","They prevent all misinformation"],
    explanation: "Captions support people who are deaf or hard of hearing and many other viewers."
  },
  {
    question: "Why do platforms review and remove some content?",
    correct: "To enforce rules and address harmful or prohibited material",
    wrong: ["To guarantee every opinion is correct","To make all accounts identical","To eliminate internet access"],
    explanation: "Moderation can help enforce platform policies and safety standards."
  },
  {
    question: "You tap the \"Report\" button on a post. What does this do?",
    correct: "A notification asking a platform to review potentially violating content",
    wrong: ["A password reset","A private photo album","A browser bookmark"],
    explanation: "Reports alert platforms to content that may violate their rules."
  },
  {
    question: "When reporting online abuse, what helpful information should you include?",
    correct: "Relevant details and evidence, when safe and appropriate",
    wrong: ["More insults","Someone else's password","Unrelated rumors"],
    explanation: "Useful reports provide context without spreading harmful content unnecessarily."
  },
  {
    question: "Which feature stops an account from contacting you?",
    correct: "A tool that restricts contact or interaction from an account",
    wrong: ["A tool that publishes private data","A way to increase followers","A method of sharing passwords"],
    explanation: "Blocking can help limit unwanted interactions."
  },
  {
    question: "A friend keeps pressuring you to do something online that you're uncomfortable with. What is the healthiest response?",
    correct: "Set boundaries and seek support when needed",
    wrong: ["Agree to every request","Share private information","Ignore personal safety"],
    explanation: "You can decline unsafe or uncomfortable online requests."
  },
  {
    question: "Someone online keeps asking you to send private pictures. What should you do?",
    correct: "Do not send anything you feel pressured to share and seek trusted support",
    wrong: ["Send images to stop the pressure","Post them publicly","Share account credentials"],
    explanation: "Respect your boundaries and do not give in to coercion."
  },
  {
    question: "Which term describes threatening to expose private images unless you send money or more material?",
    correct: "Threatening to expose intimate content to demand money or more material",
    wrong: ["A normal software update","A public school announcement","A secure password"],
    explanation: "Sextortion is a form of coercion and should be reported with trusted support."
  },
  {
    question: "What is the best way to respond if you are threatened online?",
    correct: "Preserve evidence if safe, block or report, and seek trusted help",
    wrong: ["Pay immediately without seeking help","Threaten back","Share more private information"],
    explanation: "Do not handle threats alone; use reporting and support resources."
  },
  {
    question: "Digital rights come with responsibilities. Which one is it?",
    correct: "Respecting others' privacy, safety, and intellectual property",
    wrong: ["Sharing passwords","Copying everything without credit","Harassing people"],
    explanation: "Digital rights come with responsibilities toward others."
  },
  {
    question: "Which action is an example of ethical online behavior?",
    correct: "Giving credit and communicating honestly",
    wrong: ["Impersonating someone","Spreading false rumors","Stealing account information"],
    explanation: "Ethical online behavior includes honesty, respect, and attribution."
  },
  {
    question: "Why is it harmful to spread rumors online?",
    correct: "Rumors can harm people and may be false",
    wrong: ["Rumors always improve privacy","Rumors verify themselves","Rumors protect accounts"],
    explanation: "Verify claims before sharing because rumors can cause harm."
  },
  {
    question: "Which choice describes responsible sharing?",
    correct: "Sharing content after checking accuracy, privacy, and context",
    wrong: ["Forwarding every message","Posting private details","Sharing unverified accusations"],
    explanation: "Responsible sharing considers truth, consent, and possible consequences."
  },
  {
    question: "You aren't sure whether a post is true. What should you do before sharing it?",
    correct: "Pause and verify it before sharing",
    wrong: ["Share it to ask later","Add a dramatic headline","Assume it is true"],
    explanation: "Verification helps reduce the spread of false information."
  },
  {
    question: "What makes a strong online community?",
    correct: "To support respectful, safe, and constructive participation",
    wrong: ["To encourage harassment","To spread scams","To expose private information"],
    explanation: "Healthy online communities promote respectful interaction."
  },
  {
    question: "Which principle sums up responsible social media use?",
    correct: "Be respectful, protect privacy, and think before sharing",
    wrong: ["Post as quickly as possible","Seek attention at any cost","Ignore the effects on others"],
    explanation: "Responsible use combines respect, privacy awareness, and thoughtful communication."
  },
  {
    question: "What does a VPN commonly do?",
    correct: "Encrypting internet traffic and hiding your IP address from sites",
    wrong: ["Making your internet faster in every case", "Removing all viruses", "Deleting your digital footprint"],
    explanation: "A VPN adds privacy on untrusted networks, but it does not make you anonymous or fully safe."
  },
  {
    question: "A caller pretends to be from IT and talks you into sharing your password. What is this tactic called?",
    correct: "Tricking people into giving up information or access",
    wrong: ["Building a social media app", "Making new friends at school", "Updating software"],
    explanation: "Social engineering targets people instead of computers."
  },
  {
    question: "You get a text with a fake delivery link. What is this type of phishing called?",
    correct: "Phishing carried out through text messages",
    wrong: ["Cleaning a phone screen", "Sharing a funny video", "Backing up photos"],
    explanation: "Smishing texts often contain fake links or urgent requests."
  },
  {
    question: "Someone phones you pretending to be your bank. What is this phishing method called?",
    correct: "Phishing carried out through phone calls or voice messages",
    wrong: ["Recording a video blog", "Joining a video call", "Searching with your voice"],
    explanation: "Callers may pretend to be banks or companies to steal information."
  },
  {
    question: "Someone makes a fake profile with stolen photos to deceive you. What is this called?",
    correct: "Creating a fake online identity to deceive someone",
    wrong: ["Posting a photo of a pet fish", "Using a nickname in a game", "Sharing a news article"],
    explanation: "Catfishers use fake profiles to trick people into trust, money, or information."
  },
  {
    question: "A stranger sends you a friend request. What is the safest choice?",
    correct: "Check who they are and avoid accepting people you do not know",
    wrong: ["Accept it right away", "Send them your phone number", "Share your location"],
    explanation: "Accepting strangers can expose your information and posts to people you do not know."
  },
  {
    question: "Who counts as a \"trusted adult\" you can talk to about online problems?",
    correct: "A reliable grown-up you can go to for help with online problems",
    wrong: ["Anyone who messages you first", "A random online contact", "A user with many followers"],
    explanation: "Telling a trusted adult is a good step when something online feels unsafe."
  },
  {
    question: "Which person is an upstander?",
    correct: "Someone who takes safe action to help when they see bullying",
    wrong: ["Someone who watches and says nothing", "Someone who joins in", "Someone who shares the post"],
    explanation: "Upstanders support the target and report harmful behavior."
  },
  {
    question: "Some students have fast internet and devices at home while others do not. What is this gap called?",
    correct: "The gap between people who have access to technology and those who do not",
    wrong: ["A broken phone screen", "A split between two apps", "A type of internet cable"],
    explanation: "Differences in internet access and devices can create unequal opportunities."
  },
  {
    question: "What does it mean when a work is in the public domain?",
    correct: "Creative works that are not protected by copyright and can be freely used",
    wrong: ["Works that nobody is allowed to use", "Any file found online", "Private company documents"],
    explanation: "Public domain works can be used without permission, usually because copyright has expired."
  },
  {
    question: "Which statement best explains fair use?",
    correct: "Limited use of copyrighted material under certain conditions, such as education or commentary",
    wrong: ["Using any work you like for free", "Copying a whole book", "Using work without credit for money"],
    explanation: "Fair use depends on factors like purpose, amount used, and effect on the original work."
  },
  {
    question: "You found the perfect picture through an online search. Can you use it however you like?",
    correct: "No, many images are protected and you need permission or a suitable license",
    wrong: ["Yes, all online images are free", "Yes, if you change the color", "Yes, if it has no watermark"],
    explanation: "Check the license or ask for permission before using someone else's image."
  },
  {
    question: "When you tick \"I agree\" before using an app, what are you agreeing to?",
    correct: "Rules you agree to follow when using a website or app",
    wrong: ["A list of your passwords", "A type of advertisement", "A virus warning"],
    explanation: "Terms of service explain what users and companies can and cannot do."
  },
  {
    question: "How can a reverse image search help you?",
    correct: "Find where an image came from and check if it has been altered or reused",
    wrong: ["Make an image bigger", "Delete an image online", "Hide an image from others"],
    explanation: "Reverse image searches can help expose fake or misleading photos."
  },
  {
    question: "A joke news site posts a ridiculous story and people share it as if it were real. What type of content is it?",
    correct: "Humor that exaggerates things to make a point, which may be mistaken for real news",
    wrong: ["A verified news report", "A security warning", "A type of advertisement"],
    explanation: "Satire sites publish jokes that can spread as misinformation if people do not notice."
  },
  {
    question: "An account that posts constantly at all hours may be run by what?",
    correct: "An automated program that can perform tasks or act like a user",
    wrong: ["A type of keyboard", "A paid subscription", "A secure password"],
    explanation: "Bots can be helpful, but some are used to spread spam or false information."
  },
  {
    question: "How can fake online reviews hurt shoppers?",
    correct: "They can mislead people into buying poor products or services",
    wrong: ["They make products cheaper", "They improve website security", "They protect your privacy"],
    explanation: "Fake reviews hurt honest consumers and businesses."
  },
  {
    question: "Which login method asks for a password plus a code sent to your phone?",
    correct: "Confirming your identity with a password and a second step, like a code",
    wrong: ["Typing your password twice", "Using two usernames", "Logging in on two devices"],
    explanation: "A second step makes it harder for someone to break into your account."
  },
  {
    question: "Why is your birthday a poor choice for a device lock code?",
    correct: "It is easy for others to guess",
    wrong: ["It makes the device slower", "It uses too much battery", "It deletes your photos"],
    explanation: "Avoid codes based on personal information that others may know."
  },
  {
    question: "What does incognito or private browsing mode actually do?",
    correct: "A mode that does not save your browsing history on that device",
    wrong: ["A mode that hides you from all websites", "A mode that removes viruses", "A mode that makes you anonymous online"],
    explanation: "Private browsing limits local history, but websites and networks may still see your activity."
  },
  {
    question: "Which habit shows good email etiquette?",
    correct: "Using a clear subject line and a polite, respectful tone",
    wrong: ["Writing everything in capital letters", "Leaving the subject blank", "Replying to all with jokes"],
    explanation: "Clear and polite emails make communication easier and more professional."
  },
  {
    question: "Why should you think twice before clicking \"reply all\"?",
    correct: "Your message may go to many people who do not need it",
    wrong: ["It deletes the original email", "It makes the email private", "It speeds up the internet"],
    explanation: "Using reply-all by mistake can share private or unnecessary information."
  },
  {
    question: "Which behavior is good video call etiquette?",
    correct: "Mute when not speaking and be respectful of others",
    wrong: ["Talk over everyone", "Record others without telling them", "Keep your microphone loud at all times"],
    explanation: "Respectful habits make online meetings work better for everyone."
  },
  {
    question: "Your friend sent you a private message. Can you screenshot it and share it with others?",
    correct: "Not without the other person's permission",
    wrong: ["Yes, always", "Yes, if you are angry", "Yes, if it is funny"],
    explanation: "Sharing private messages can break trust and may be harmful or against the rules."
  },
  {
    question: "Which behavior makes a group chat pleasant for everyone?",
    correct: "Being kind, staying on topic, and respecting others' time",
    wrong: ["Sending messages all night", "Leaving people out on purpose", "Sharing someone's secrets"],
    explanation: "Group chats work best when everyone feels respected."
  },
  {
    question: "Which situation shows a typical tech support scam?",
    correct: "An unexpected pop-up or call saying your device is infected and asking for access or payment",
    wrong: ["A message from your own school IT help desk you requested", "A normal software update notice from your device", "A bill for a service you signed up for"],
    explanation: "Real companies rarely contact you out of the blue to demand remote access or payment."
  },
  {
    question: "You find an online shop you've never heard of. What should you check before buying?",
    correct: "Check reviews, contact details, and whether the site is secure",
    wrong: ["Pay immediately because the price is low", "Send your password to the seller", "Ignore the return policy"],
    explanation: "Researching a seller can help you avoid fake stores."
  },
  {
    question: "A game offers gems for real money inside the app. What is this called?",
    correct: "Paying real money for extras inside an app or game",
    wrong: ["A free download", "A password reset", "A software update"],
    explanation: "In-app purchases can add up quickly, so it is wise to set limits and ask before buying."
  },
  {
    question: "Why do many apps set a minimum age for users?",
    correct: "To help protect young users and follow privacy laws",
    wrong: ["To make the app slower", "To hide the app from adults", "To increase the number of ads"],
    explanation: "Age rules exist because of safety, privacy, and legal reasons."
  },
  {
    question: "Why is saving your passwords in the browser risky on a shared computer?",
    correct: "Other people using the device may be able to access your accounts",
    wrong: ["It makes the computer slower", "It deletes your files", "It stops antivirus from working"],
    explanation: "Do not save logins on shared or public devices, and always log out."
  },
  {
    question: "You finish using a computer at the library. What should you do?",
    correct: "Log out of your accounts and close the browser",
    wrong: ["Leave your accounts open", "Save your passwords in the browser", "Leave your files on the desktop"],
    explanation: "Logging out protects your accounts from the next person who uses the device."
  },
  {
    question: "Why shouldn't you share personal details in an online game chat?",
    correct: "You may be talking to strangers who could misuse the information",
    wrong: ["Game chats delete messages instantly", "Other players always know you already", "It makes the game lag"],
    explanation: "Keep personal details like your address, school, and phone number private."
  },
  {
    question: "True or False: Deleting a post guarantees that nobody else has a copy of it.",
    correct: "False",
    wrong: ["True"],
    explanation: "Screenshots, reposts, and downloads can keep copies alive after you delete something."
  },
  {
    question: "True or False: A private account means your posts can never be shared by anyone.",
    correct: "False",
    wrong: ["True"],
    explanation: "Followers can still screenshot or describe your posts, so private settings are not a guarantee."
  },
  {
    question: "True or False: A post with thousands of likes must be true.",
    correct: "False",
    wrong: ["True"],
    explanation: "Popularity does not prove accuracy. False posts can go viral too."
  },
  {
    question: "True or False: You should ask permission before posting a photo that shows your friends.",
    correct: "True",
    wrong: ["False"],
    explanation: "Asking first respects other people's privacy and consent."
  },
  {
    question: "True or False: Social media algorithms show every user exactly the same content.",
    correct: "False",
    wrong: ["True"],
    explanation: "Algorithms personalize feeds based on activity and other signals."
  },
  {
    question: "True or False: Reporting a harmful post can help keep an online space safer.",
    correct: "True",
    wrong: ["False"],
    explanation: "Reports let platforms review content that may break their rules."
  },
  {
    question: "True or False: Taking breaks from social media can be good for your well-being.",
    correct: "True",
    wrong: ["False"],
    explanation: "Breaks help with sleep, focus, and a healthy balance with offline life."
  },
  {
    question: "True or False: Using a different strong password for each account makes you safer.",
    correct: "True",
    wrong: ["False"],
    explanation: "If one account is leaked, your other accounts stay protected."
  },
  {
    question: "True or False: It's fine to share a screenshot of a private chat to embarrass someone.",
    correct: "False",
    wrong: ["True"],
    explanation: "Sharing private messages to embarrass someone is harmful and can be a form of bullying."
  },
  {
    question: "True or False: Schools and employers may look at your public social media posts.",
    correct: "True",
    wrong: ["False"],
    explanation: "Public posts can be seen by many people, including those who may judge your reputation."
  },
  {
    question: "True or False: Photos you post can reveal your location even if you never type it.",
    correct: "True",
    wrong: ["False"],
    explanation: "Backgrounds, landmarks, and photo data can show where you are or live."
  },
  {
    question: "True or False: Giving credit to the original creator of a photo or meme is good practice.",
    correct: "True",
    wrong: ["False"],
    explanation: "Crediting creators shows respect for their work."
  },
  {
    question: "True or False: You must accept every friend request to be a good digital citizen.",
    correct: "False",
    wrong: ["True"],
    explanation: "You can decline requests from people you don't know to protect your privacy."
  },
  {
    question: "True or False: A verified badge means everything an account posts is true.",
    correct: "False",
    wrong: ["True"],
    explanation: "A badge confirms identity, not accuracy. Always check what is posted."
  },
  {
    question: "True or False: Sharing a rumor is harmless if you didn't start it.",
    correct: "False",
    wrong: ["True"],
    explanation: "Passing a rumor along helps it spread and can hurt the person it's about."
  },
  {
    question: "True or False: It's okay to use someone else's account if they leave it logged in.",
    correct: "False",
    wrong: ["True"],
    explanation: "Using another person's account without permission is a breach of their privacy."
  },
  {
    question: "True or False: Fake accounts can be used to spread false information.",
    correct: "True",
    wrong: ["False"],
    explanation: "Fake accounts can make false stories look popular and trustworthy."
  },
  {
    question: "True or False: Anything you say in a private message is guaranteed to stay private.",
    correct: "False",
    wrong: ["True"],
    explanation: "The other person can share or screenshot your messages, and accounts can be hacked."
  },
  {
    question: "True or False: Blocking a person who keeps bothering you is a reasonable way to protect yourself.",
    correct: "True",
    wrong: ["False"],
    explanation: "Blocking limits unwanted contact and is a normal safety tool."
  },
  {
    question: "True or False: Posting when you're angry can lead to regret later.",
    correct: "True",
    wrong: ["False"],
    explanation: "Pausing before posting helps you avoid words you can't take back."
  },
  {
    question: "Which of these is NOT a good way to check if a news story is true?",
    correct: "Share it first and see if people say it's fake",
    wrong: ["Look for the same story from other trusted sources", "Check who wrote it and when", "Search for the original source"],
    explanation: "Verify before sharing. Sharing first can spread false information."
  },
  {
    question: "Which of these is NOT a sign of a phishing message?",
    correct: "A message from a known contact that you were expecting",
    wrong: ["Urgent threats to close your account", "A link with a misspelled website name", "A request for your password"],
    explanation: "Expected messages from known contacts are normal. Urgency, odd links, and password requests are warning signs."
  },
  {
    question: "Which of these is NOT part of being a responsible poster?",
    correct: "Posting private details about someone else",
    wrong: ["Checking facts before sharing", "Thinking about how others will feel", "Crediting the original creator"],
    explanation: "Responsible posters protect other people's privacy."
  },
  {
    question: "Which of these is NOT a healthy screen-time habit?",
    correct: "Scrolling in bed until very late every night",
    wrong: ["Taking breaks during long sessions", "Turning off notifications at bedtime", "Setting a daily time limit"],
    explanation: "Late-night scrolling can hurt sleep and concentration."
  },
  {
    question: "Which of these is NOT a good password practice?",
    correct: "Using your pet's name for every account",
    wrong: ["Using a long passphrase", "Using a password manager", "Turning on two-step verification"],
    explanation: "Easy-to-guess, reused passwords put all your accounts at risk."
  },
  {
    question: "Which of these is NOT a respectful way to disagree online?",
    correct: "Mocking the person in the comments",
    wrong: ["Sharing a different source politely", "Asking a clarifying question", "Agreeing to disagree and moving on"],
    explanation: "Respectful disagreement focuses on ideas, not insults."
  },
  {
    question: "Which of these is the SAFEST thing to post publicly?",
    correct: "A photo of your finished drawing with no personal details",
    wrong: ["Your home address", "Your login password", "Your live location while home alone"],
    explanation: "Choose content that doesn't reveal private or sensitive information."
  },
  {
    question: "Which of these is NOT a way to protect your privacy on social media?",
    correct: "Accepting every follow request",
    wrong: ["Reviewing your privacy settings", "Limiting who sees your posts", "Turning off location tagging"],
    explanation: "Accepting everyone can expose your posts to people you don't know."
  },
  {
    question: "Which of these is NOT a reason to cite sources?",
    correct: "To make your work look longer",
    wrong: ["To give credit to creators", "To help readers find the original", "To show your information is trustworthy"],
    explanation: "Citations are about honesty and credit, not length."
  },
  {
    question: "Which of these is NOT something an upstander does?",
    correct: "Laughs along and reposts the mean post",
    wrong: ["Checks in on the person being targeted", "Reports the harmful post", "Tells a trusted adult"],
    explanation: "Reposting mean content spreads the harm instead of stopping it."
  },
  {
    question: "Your friend posts something that makes you worried about how they are feeling. What is the best thing to do?",
    correct: "Reach out privately and tell a trusted adult if you're concerned",
    wrong: ["Ignore it because it's only online", "Comment jokes on the post", "Share the post with everyone"],
    explanation: "Caring, private support and involving a trusted adult can really help."
  },
  {
    question: "You accidentally post a photo you didn't mean to share. What should you do first?",
    correct: "Delete it and tell anyone who might be affected",
    wrong: ["Leave it and hope nobody saw", "Post another photo to bury it", "Blame someone else"],
    explanation: "Acting quickly and honestly limits the damage."
  },
  {
    question: "A video claims a food cures every illness and says \"share before it's deleted!\" What should you do?",
    correct: "Check trusted health sources before deciding to share",
    wrong: ["Share it right away", "Tag all your friends", "Believe it because it has many views"],
    explanation: "Urgent pressure to share is a warning sign. Verify first."
  },
  {
    question: "You're added to a group chat where people are making fun of a classmate. What is the best response?",
    correct: "Don't join in, speak up or leave if it's safe, and report it",
    wrong: ["Add your own jokes", "Stay silent and keep laughing", "Screenshot it to post publicly"],
    explanation: "Not joining in and reporting the behavior helps stop bullying."
  },
  {
    question: "You want to post a funny video of your classmate dancing. What is the best step?",
    correct: "Ask them first and respect their answer",
    wrong: ["Post it since it's funny", "Post it and tag them", "Ask only after posting"],
    explanation: "Consent comes before posting, not after."
  },
  {
    question: "An online friend you've never met asks where you live. What should you do?",
    correct: "Don't share it and tell a trusted adult if they keep asking",
    wrong: ["Share only your street name", "Send a photo of your house", "Ask them to share first and then tell"],
    explanation: "Your address is private information that should not be given to people you don't know."
  },
  {
    question: "You see a post that includes your friend's private phone number. What should you do?",
    correct: "Tell your friend and report the post",
    wrong: ["Copy it and share it", "Ignore it", "Comment \"who is this?\""],
    explanation: "Reporting the post and warning your friend helps protect their privacy."
  },
  {
    question: "A friend's account messages you asking for money, but the message sounds odd. What is the best step?",
    correct: "Contact your friend another way to check before replying",
    wrong: ["Send the money quickly", "Click the link it sent", "Reply with your password"],
    explanation: "Hacked accounts are often used for scams, so verify through another channel."
  },
  {
    question: "You're proud of a school project and want to share it online. What should you consider first?",
    correct: "Whether it shows private details about you or others",
    wrong: ["How many likes it will get", "Whether others will be jealous", "Whether it will go viral"],
    explanation: "Think about privacy before posting, even for good news."
  },
  {
    question: "You notice you've spent three hours scrolling instead of doing homework. What is a good next step?",
    correct: "Set a timer or limit and take a break",
    wrong: ["Keep scrolling until you feel finished", "Delete your homework", "Turn up the notifications"],
    explanation: "Limits and breaks help you balance screen time with responsibilities."
  }
];

// settings for each difficulty
var difficulties = {
  easy: { amount: 10, pass: 50, name: "Easy" },
  medium: { amount: 20, pass: 60, name: "Medium" },
  hard: { amount: 30, pass: 70, name: "Hard" },
  expert: { amount: 50, pass: 80, name: "Expert" }
};

var quizQuestions = [];
var currentQuestion = 0;
var score = 0;
var answered = false;
var difficulty = "easy";

// mixes up a list
function shuffle(list) {
  var newList = list.slice();
  newList.sort(function () {
    return Math.random() - 0.5;
  });
  return newList;
}

function startQuiz() {
  difficulty = document.getElementById("difficulty").value;
  var amount = difficulties[difficulty].amount;

  // if the user picked a number use that instead
  var chosen = document.getElementById("question-limit").value;
  if (chosen != "auto") {
    amount = Number(chosen);
  }

  // cant ask more questions than we have
  if (amount > questions.length) {
    amount = questions.length;
  }

  quizQuestions = shuffle(questions).slice(0, amount);
  currentQuestion = 0;
  score = 0;

  document.getElementById("settings-panel").hidden = true;
  document.getElementById("quiz-panel").hidden = false;
  document.getElementById("result-panel").hidden = true;

  showQuestion();
}

function showQuestion() {
  answered = false;
  var q = quizQuestions[currentQuestion];

  document.getElementById("question-count").textContent =
    "Question " + (currentQuestion + 1) + " of " + quizQuestions.length;
  document.getElementById("score-count").textContent = "Score: " + score;
  document.getElementById("progress-bar").style.width =
    (currentQuestion / quizQuestions.length) * 100 + "%";

  document.getElementById("question").textContent = q.question;
  document.getElementById("feedback").textContent = "";
  document.getElementById("next-button").disabled = true;

  if (currentQuestion == quizQuestions.length - 1) {
    document.getElementById("next-button").textContent = "See results";
  } else {
    document.getElementById("next-button").textContent = "Next question";
  }

  var allAnswers;
  if (q.wrong.length == 1) {
    // true or false questions always show True first
    allAnswers = ["True", "False"];
  } else {
    // put the right answer with the wrong ones and mix them
    allAnswers = shuffle(q.wrong.concat([q.correct]));
  }

  var answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  for (var i = 0; i < allAnswers.length; i++) {
    var button = document.createElement("button");
    button.className = "answer";
    button.textContent = allAnswers[i];
    button.onclick = checkAnswer;
    answersDiv.appendChild(button);
  }
}

function checkAnswer(event) {
  if (answered == true) {
    return;
  }
  answered = true;

  var clicked = event.target;
  var q = quizQuestions[currentQuestion];

  if (clicked.textContent == q.correct) {
    score = score + 1;
    clicked.classList.add("correct");
    document.getElementById("feedback").textContent = "Correct! " + q.explanation;
  } else {
    clicked.classList.add("incorrect");
    document.getElementById("feedback").textContent = "Not quite. " + q.explanation;
  }

  // disable all buttons and show the right one in green
  var buttons = document.getElementById("answers").children;
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
    if (buttons[i].textContent == q.correct) {
      buttons[i].classList.add("correct");
    }
  }

  document.getElementById("score-count").textContent = "Score: " + score;
  document.getElementById("next-button").disabled = false;
}

function nextQuestion() {
  if (answered == false) {
    return;
  }

  currentQuestion = currentQuestion + 1;

  if (currentQuestion < quizQuestions.length) {
    showQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  document.getElementById("quiz-panel").hidden = true;
  document.getElementById("result-panel").hidden = false;

  var settings = difficulties[difficulty];
  var percent = Math.round((score / quizQuestions.length) * 100);

  document.getElementById("final-score").textContent =
    score + " / " + quizQuestions.length;

  if (percent >= settings.pass) {
    document.getElementById("result-message").textContent =
      "Congratulations! You passed " + settings.name + " difficulty!";
  } else {
    document.getElementById("result-message").textContent =
      "You did not reach the passing score for " + settings.name + ". Try again!";
  }

  document.getElementById("result-detail").textContent =
    "You scored " + percent + "%. Passing score: " + settings.pass + "%.";
  document.getElementById("progress-bar").style.width = "100%";
}

function restart() {
  document.getElementById("result-panel").hidden = true;
  document.getElementById("quiz-panel").hidden = true;
  document.getElementById("settings-panel").hidden = false;
}

document.getElementById("start-button").onclick = startQuiz;
document.getElementById("next-button").onclick = nextQuestion;
document.getElementById("restart-button").onclick = restart;
