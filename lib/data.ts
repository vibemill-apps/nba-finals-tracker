export interface GameDetails {
  gameNumber: number;
  score: string;
  topScorer: { name: string; points: number };
  keyMoment: string;
  date: string;
  location: string;
}

export interface TimelineEvent {
  label: string;
  description: string;
  id: string;
}

export interface ArticleData {
  title: string;
  subtitle: string;
  heroNumber: string;
  heroLabel: string;
  lede: string;
  narrativeParagraphs: { text: string; statIds?: string[] }[];
}

export function getArticleData(): ArticleData {
  return {
    title: 'New York Knicks beat San Antonio Spurs by one point for 2-0 lead in NBA Finals',
    subtitle: 'The red-hot Knicks are going home, two wins away from an NBA championship that the capital of the world has been waiting to see for generations.',
    heroNumber: '2',
    heroLabel: 'Series Lead',
    lede: 'In a game that felt like a decade’s worth of basketball compressed into 48 minutes, the New York Knicks survived a frantic final possession to defeat the San Antonio Spurs 105–104 on Friday night, taking a 2-0 series lead as the NBA Finals shift to Madison Square Garden. The victory extended New York’s postseason winning streak to 13 games — the second longest in NBA history — and placed the franchise on the cusp of its first championship since 1973.',
    narrativeParagraphs: [
      {
        text: 'SAN ANTONIO — The Frost Bank Center fell silent as Victor Wembanyama’s 18-foot jumper from the left wing clanged off the back rim, the final gasp of a Spurs team that had fought back from a 14-point deficit only to lose on a turnover and a free throw. Wembanyama, who finished with 29 points and 12 rebounds, had been unstoppable in the fourth quarter — but on the last play, with 9.5 seconds remaining, a frantic pass from De’Aaron Fox sailed out of bounds. The turnover gave the ball back to the Knicks, and Jalen Brunson, fouled on the ensuing inbound, calmly sank the go-ahead free throw.',
        statIds: ['wemby29', 'brunsonClutch']
      },
      {
        text: 'The game was a microcosm of the series: New York, trailing by more than 10 points for the second consecutive game, relied on its depth and resolve. Karl-Anthony Towns led the Knicks with 21 points and 13 rebounds, while Brunson added 18 points and 7 assists despite shooting just 6-of-19 from the field. “We don’t get rattled,” an official Knicks spokesperson said after the game. “We’ve been in these spots all playoffs.” Indeed, the Knicks have now won a staggering 13 straight postseason games, a streak that ties the 2001 Lakers and trails only the 2017 Warriors.',
        statIds: ['towns21', 'streak13']
      },
      {
        text: 'Game 1 on Wednesday had followed a similar script: New York erased a 14-point third-quarter hole to win 105-95, with Brunson scoring 30 points — including a dagger three-pointer and pull-up jumper in the final two minutes. That victory stole home-court advantage from the Spurs, who had entered as 6.5-point favorites. Now, heading back to New York for Game 3 on Monday, the Knicks have a chance to complete a sweep on their home floor — a thought that seemed impossible six months ago, when the team was fighting for playoff seeding.',
        statIds: ['game1Brunson30']
      },
      {
        text: 'The historical significance is not lost on the franchise. New York is just the third team in NBA history to win the first two games of the Finals on the road, joining Michael Jordan’s 1993 Chicago Bulls and Hakeem Olajuwon’s 1995 Houston Rockets. For a city that has not celebrated a major professional sports championship since the Yankees in 2009, the anticipation is electric. “Knickerbocker fever is sweeping the city,” said an analyst for a local sports network. “These games at the Garden will be the loudest we’ve ever heard.” Secondary-market ticket prices for Game 3 have already soared, with the cheapest nosebleeds topping $800.',
        statIds: ['thirdTeam', 'ticketPrices']
      },
      {
        text: 'But the Spurs, a team built around Wembanyama’s unique brilliance and a supporting cast of veterans, are far from finished. The 7-foot-4 French phenom has averaged 29.5 points and 11 rebounds through the first two games, and San Antonio’s shooters – Fox (22 points in Game 2) and Devin Vassell (18) – have shown they can light it up. “We’re going home to a hostile environment, but we’ve won on the road all year,” a Spurs spokesperson said. “This series is far from over.” Game 3 tips at 8:30 p.m. ET Monday on ABC and ESPN, with the Knicks seeking to become the fourth team ever to sweep the Finals.',
        statIds: ['wembyAvg', 'game3Time']
      }
    ]
  };
}

export function getGameDetails(): GameDetails[] {
  return [
    {
      gameNumber: 1,
      score: 'Knicks 105, Spurs 95',
      topScorer: { name: 'Jalen Brunson', points: 30 },
      keyMoment: 'Brunson hits dagger three with 1:43 left',
      date: 'June 3, 2026',
      location: 'Frost Bank Center, San Antonio'
    },
    {
      gameNumber: 2,
      score: 'Knicks 105, Spurs 104',
      topScorer: { name: 'Karl-Anthony Towns', points: 21 },
      keyMoment: 'Wembanyama turnover, Brunson free throw, Wemby miss',
      date: 'June 5, 2026',
      location: 'Frost Bank Center, San Antonio'
    }
  ];
}

export function getSeriesTimeline(): TimelineEvent[] {
  return [
    {
      label: 'Game 3',
      description: 'Monday, June 8 at 8:30 PM ET — Madison Square Garden, New York (ABC/ESPN)',
      id: 'game3'
    },
    {
      label: 'Game 4 (if nec.)',
      description: 'Wednesday, June 10 at 8:30 PM ET — Madison Square Garden (ABC/ESPN)',
      id: 'game4'
    },
    {
      label: 'Game 5 (if nec.)',
      description: 'Friday, June 12 at 8:30 PM ET — Frost Bank Center, San Antonio (ABC/ESPN)',
      id: 'game5'
    }
  ];
}
// nudge
// recheck this
// idk
// idk
// tweak
