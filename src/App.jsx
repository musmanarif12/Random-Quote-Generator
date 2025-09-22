import { useState } from "react";
import "./App.css";

export default function App() {
  const quotes = [
    "Social engineering bypasses all technologies, including firewalls.",
    "There is no patch for stupidity.",
    "I was addicted to hacking, more for the intellectual challenge, the curiosity, the seduction of adventure; not for stealing, or causing damage or writing computer viruses.",
    "My primary goal of hacking was the intellectual curiosity, the seduction of adventure.",
    "You can never protect yourself 100%. What you do is protect your self as much as possible and mitigate risk to an acceptable degree. You can never remove all risk.",
    "Companies spend millions of dollars on firewalls and secure access devices, and it’s money wasted because none of these measures address the weakest link in the security chain: the people who use, administer and operate computer systems.",
    "Social engineering is using manipulation, influence and deception to convince a human who has access to a computer system to do something, like click on an attachment in an e-mail.",
    "The key to social engineering is influencing a person to do something that allows the hacker to gain access to information or your network.",
    "Social engineers veil themselves in a cloak of believability.",
    "It’s true, I had hacked into a lot of companies, and took copies of the source code to analyze it for security bugs. If I could locate security bugs, I could become better at hacking into their systems. It was all towards becoming a better hacker.",
    "Hackers are breaking the systems for profit. Before, it was about intellectual curiosity and pursuit of knowledge and thrill, and now hacking is big business.",
    "I get hired to hack into computers now and sometimes it’s actually easier than it was years ago.",
    "As a young boy, I was taught in high school that hacking was cool.",
    "Security is always going to be a cat and mouse game because there’ll be people out there that are hunting for the zero day award, you have people that don't have configuration management, don't have vulnerability management, don't have patch management.",
    "The methods that will most effectively minimize the ability of intruders to compromise information security are comprehensive user training and education. Enacting policies and procedures simply won't suffice: even with oversight the policies and procedures may not be effective: my access to Motorola, Nokia, ATT, Sun depended upon the willingness of people to bypass policies and procedures that were in place for years before I compromised them successfully.",
    "I characterize myself as a retired hacker. I’m applying what I know to improve security at companies.",
    "New security loopholes are constantly popping up because of wireless networking. The cat-and-mouse game between hackers and system administrators is still in full swing.",
    "“Hacking was the only entertainment that would occupy my mind -- like a huge video game, but with real consequences. I could have evaded the FBI a lot longer if I had been able to control my passion for hacking.",
    "People are prone to taking mental shortcuts. They may know that they shouldn’t give out certain information, but the fear of not being nice, the fear of appearing ignorant, the fear of a perceived authority figure – all these are triggers, which can be used by a social engineer to convince a person to override established security procedures.",
    "Every hacker is to some extent a rebel who lives by different standards and enjoys beating the system.",
  ];

  const [quote, setQuote] = useState("");
  const changeQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };
  return (
    <div className="App">
      <h1>Random Quote Generator</h1>
      <h3>
        “Need a spark of inspiration? Tap below to get your random quote.”
      </h3>
      {quote && <b><p>{quote}</p></b>}
      <button onClick={changeQuote}>New Quote</button>
    </div>
  );
}
