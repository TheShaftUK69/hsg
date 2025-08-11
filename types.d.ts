// types.d.ts

// Existing types (enhanced)
type Standing = {
    league: League;
}

type League = {
    id: number,
    name: string,
    country: string,
    logo: string,
    flag: string,
    season: number,
    standings: [
        Team[]
    ]
}

type Team = {
    rank: number,
    team: {
        id: number,
        name: string,
        logo: string
    },
    points: number,
    goalsDiff: number,
    group: string,
    form: string,
    status: string,
    description: string,
    all: Games,
    home: Games,
    away: Games,
    update: string
}

type Games = {
    played: number,
    win: number,
    draw: number,
    lose: number,
    goals: {
        for: number,
        against: number
    }
}

// Fixtures (existing)
type FixtureInfo = {
    id: number,
    referee: string,
    timezone: string,
    date: string,
    timestamp: number,
    periods: {
        fisrt: number,
        second: number
    },
    venue: {
        id: number,
        name: string,
        city: string
    },
    status: {
        long: string,
        short: string,
        elapsed: number
    }
}

type LeagueFixtures = {
    id: number,
    name: string,
    country: string,
    logo: string,
    flag: string,
    season: number,
    round: string
}

type Teams = {
    home: {
        id: number,
        name: string,
        logo: string,
        winner: boolean
    },
    away: {
        id: number,
        name: string,
        logo: string,
        winner: boolean
    }
}

type Goals = {
    home: number,
    away: number
}

type Score = {
    halftime: Goals,
    fulltime: Goals,
    extratime: Goals,
    penalty: Goals
}

type Fixture = {
    fixture: FixtureInfo,
    league: LeagueFixtures,
    teams: Teams,
    goals: Goals,
    score: Score
}

type AllFixtures = {
    name: string,
    fixtures: Fixture[]
}

// NEW: Player types
type Player = {
    id: number,
    name: string,
    age?: number,
    nationality?: string,
    photo?: string,
    team: {
        id: number,
        name: string,
        logo: string
    },
    position: string,
    statistics?: PlayerStatistics
}

type PlayerStatistics = {
    season: number,
    league: {
        id: number,
        name: string,
        logo: string
    },
    games: {
        appearences: number,
        lineups: number,
        minutes: number,
        position: string,
        rating?: string
    },
    goals: {
        total: number,
        assists: number,
        saves?: number
    },
    cards: {
        yellow: number,
        red: number
    },
    shots?: {
        total: number,
        on: number
    },
    passes?: {
        total: number,
        accuracy: number
    }
}

// NEW: News types
type NewsArticle = {
    id: string,
    title: string,
    summary: string,
    content?: string,
    author?: string,
    publishedAt: string,
    category: 'transfer' | 'match' | 'contract' | 'international' | 'injury' | 'general',
    tags: string[],
    imageUrl?: string,
    source?: string,
    relatedTeams?: number[],
    relatedPlayers?: number[]
}

// NEW: Transfer types
type Transfer = {
    id: string,
    player: {
        id: number,
        name: string,
        photo?: string
    },
    fromTeam: {
        id: number,
        name: string,
        logo: string
    },
    toTeam: {
        id: number,
        name: string,
        logo: string
    },
    transferType: 'permanent' | 'loan' | 'free' | 'contract_extension',
    fee?: {
        amount: number,
        currency: string,
        formatted: string
    },
    date: string,
    contractLength?: string,
    status: 'completed' | 'pending' | 'rumored'
}

// NEW: Live Match types
type LiveMatch = {
    fixture: FixtureInfo,
    league: LeagueFixtures,
    teams: Teams,
    goals: Goals,
    score: Score,
    events?: MatchEvent[],
    isLive: boolean,
    minute?: number
}

type MatchEvent = {
    time: {
        elapsed: number,
        extra?: number
    },
    team: {
        id: number,
        name: string,
        logo: string
    },
    player: {
        id?: number,
        name: string
    },
    assist?: {
        id?: number,
        name: string
    },
    type: 'goal' | 'card' | 'substitution' | 'var',
    detail: string,
    comments?: string
}

// NEW: League Information types
type LeagueInfo = {
    id: number,
    name: string,
    country: string,
    logo: string,
    flag: string,
    season: number,
    start: string,
    end: string,
    current: boolean,
    coverage: {
        fixtures: {
            events: boolean,
            lineups: boolean,
            statistics_fixtures: boolean,
            statistics_players: boolean
        },
        standings: boolean,
        players: boolean,
        top_scorers: boolean,
        top_assists: boolean,
        top_cards: boolean,
        injuries: boolean,
        predictions: boolean,
        odds: boolean
    }
}

// NEW: Top Scorers type
type TopScorer = {
    player: Player,
    statistics: Array<{
        team: {
            id: number,
            name: string,
            logo: string
        },
        league: {
            id: number,
            name: string,
            logo: string
        },
        goals: {
            total: number,
            assists: number
        },
        games: {
            appearences: number,
            minutes: number
        }
    }>
}

// NEW: Search Results types
type TeamSearchResult = {
    team: Team,
    relevanceScore: number
}

type PlayerSearchResult = {
    player: Player,
    relevanceScore: number
}

type SearchResults = {
    teams: TeamSearchResult[],
    players: PlayerSearchResult[],
    query: string,
    totalResults: number
}

// NEW: Competition types for the enhanced leagues section
type Competition = {
    id: number,
    name: string,
    country: string,
    logo: string,
    flag: string,
    type: 'league' | 'cup' | 'international',
    level: number, // 1 = top tier, 2 = second tier, etc.
    category: 'mens' | 'womens' | 'youth' | 'amateur',
    ageGroup?: 'u21' | 'u19' | 'u18' | 'u17',
    season: {
        start: string,
        end: string,
        current: boolean
    },
    teams: number, // number of teams
    currentLeader?: {
        teamId: number,
        teamName: string,
        points: number
    },
    topScorer?: {
        playerId: number,
        playerName: string,
        goals: number
    }
}

// Export all types
export { 
    Standing, 
    Team, 
    AllFixtures, 
    Fixture,
    Player,
    PlayerStatistics,
    NewsArticle,
    Transfer,
    LiveMatch,
    MatchEvent,
    LeagueInfo,
    TopScorer,
    TeamSearchResult,
    PlayerSearchResult,
    SearchResults,
    Competition
}