import { pgTable, text, serial, integer, boolean, timestamp, varchar, jsonb, real, primaryKey } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import type { RecurrenceRule } from "./recurrence";
import { recurrenceRuleSchema } from "./recurrence";

// Cuisine/category types for Best of Denver restaurant & spot listings
export const restaurantCuisineTypes = [
  'African',
  'American',
  'Bar',
  'BBQ & Southern',
  'Beer',
  'British & Irish',
  'Brunch & Breakfast',
  'Cafe',
  'Chinese',
  'Cocktails',
  'Coffee',
  'Colombian',
  'Dessert & Pastry',
  'Dinner',
  'Dive',
  'Eastern European',
  'Farm-to-Table',
  'Filipino',
  'French',
  'Fusion',
  'German & Austrian',
  'Grocery & Market',
  'Happy Hour',
  'Hot Pot & Shabu',
  'Indian & South Asian',
  'Islander',
  'Israeli',
  'Italian',
  'Japanese',
  'Jewish Deli',
  'Korean',
  'Mediterranean',
  'Mexican & Latin',
  'Pan Asian',
  'Pan Latin',
  'Patio',
  'Pizza',
  'Sandwiches',
  'Seafood',
  'Small Plates',
  'Steakhouse',
  'Sushi',
  'Taiwanese',
  'Tasting Menu',
  'Tea',
  'Thai & Southeast Asian',
  'Vegan',
  'Vietnamese',
  'Wine',
  'Other'
];

// Cuisine types for Amuse Bouche food popup events
export const cuisineTypes = [
  'African',
  'American',
  'BBQ & Southern',
  'Brunch & Breakfast',
  'Chinese',
  'Cocktails & Wine',
  'Colombian',
  'Dessert & Pastry',
  'Eastern European',
  'Farm-to-Table',
  'Filipino',
  'French',
  'Fusion',
  'Hot Pot & Shabu',
  'Indian & South Asian',
  'Israeli',
  'Italian',
  'Japanese',
  'Korean',
  'Mediterranean',
  'Mexican & Latin',
  'Pan Asian',
  'Pan Latin',
  'Pizza',
  'Seafood',
  'Small Plates',
  'Steakhouse',
  'Sushi',
  'Taiwanese',
  'Tasting Menu',
  'Thai & Southeast Asian',
  'Vegan',
  'Vietnamese',
  'Other'
];

// Define valid genres
export const genres = [
  'Rock & Alternative',
  'Folk, Country & Americana',
  'Pop & Indie Pop',
  'Electronic & Experimental',
  'Funk, Soul & Jazz',
  'Classical & Orchestral',
  'Hip Hop & R&B'
];

export interface VenueOption {
  value: string;
  label: string;
  // Reuses the same broad-tier taxonomy as the Amuse-Bouche/Artistry-
  // Nerdistry/Best of Denver Region filters (see MetroBroadRegion below) —
  // "denver" is the default here too (see hasOtherVenues/isCustomVenue in
  // Home.tsx: any venue not in this list is treated as Denver).
  group: MetroBroadRegion;
}

export const venueOptions: VenueOption[] = [
  // Denver Metro Area venues
  { value: "TBD", label: "TBD", group: "denver" },
  { value: "other", label: "Other/Festival", group: "denver" },
  { value: "Ball Arena", label: "Ball Arena", group: "denver" },
  { value: "Bellco Theatre", label: "Bellco Theatre", group: "denver" },
  { value: "Bluebird Theater", label: "Bluebird Theater", group: "denver" },
  { value: "Central Presbyterian Church", label: "Central Presbyterian Church", group: "denver" },
  { value: "Boettcher Concert Hall", label: "Boettcher Concert Hall", group: "denver" },
  { value: "Cervantes' Masterpiece Ballroom", label: "Cervantes' Masterpiece Ballroom", group: "denver" },
  { value: "City Park", label: "City Park", group: "denver" },
  { value: "Club Vinyl", label: "Club Vinyl", group: "denver" },
  { value: "Coors Field", label: "Coors Field", group: "denver" },
  { value: "Dazzle Denver", label: "Dazzle Denver", group: "denver" },
  { value: "Denver Botanic Gardens", label: "Denver Botanic Gardens", group: "denver" },
  { value: "Empower Field at Mile High", label: "Empower Field at Mile High", group: "denver" },
  { value: "Federal Theatre", label: "Federal Theatre", group: "denver" },
  { value: "Fillmore Auditorium", label: "Fillmore Auditorium", group: "denver" },
  { value: "Globe Hall", label: "Globe Hall", group: "denver" },
  { value: "Greek Theater", label: "Greek Theater", group: "denver" },
  { value: "HQ", label: "HQ", group: "denver" },
  { value: "Hi-Dive", label: "Hi-Dive", group: "denver" },
  { value: "Larimer Lounge", label: "Larimer Lounge", group: "denver" },
  { value: "Levitt Pavilion Denver", label: "Levitt Pavilion Denver", group: "denver" },
  { value: "Lost Lake Lounge", label: "Lost Lake Lounge", group: "denver" },
  { value: "Marquis Theater", label: "Marquis Theater", group: "denver" },
  { value: "Meow Wolf Denver", label: "Meow Wolf Denver", group: "denver" },
  { value: "Mission Ballroom", label: "Mission Ballroom", group: "denver" },
  { value: "Moe's Original BBQ", label: "Moe's Original BBQ", group: "denver" },
  { value: "Newman Center", label: "Newman Center", group: "denver" },
  { value: "Ogden Theatre", label: "Ogden Theatre", group: "denver" },
  { value: "Ophelia's", label: "Ophelia's", group: "denver" },
  { value: "Oriental Theater", label: "Oriental Theater", group: "denver" },
  { value: "Paramount Theatre", label: "Paramount Theatre", group: "denver" },
  { value: "Red Rocks Amphitheatre", label: "Red Rocks Amphitheatre", group: "denver" },
  { value: "ReelWorks Denver", label: "ReelWorks Denver", group: "denver" },
  { value: "Rino Country Club", label: "Rino Country Club", group: "denver" },
  { value: "Roxy on Broadway", label: "Roxy on Broadway", group: "denver" },
  { value: "Skylark Lounge", label: "Skylark Lounge", group: "denver" },
  { value: "Sound Bar", label: "Sound Bar", group: "front_range" },
  { value: "Summit Music Hall", label: "Summit Music Hall", group: "denver" },
  { value: "Swallow Hill", label: "Swallow Hill", group: "denver" },
  { value: "The Brighton", label: "The Brighton", group: "denver" },
  { value: "The Church", label: "The Church", group: "denver" },
  { value: "The D.M.V.", label: "The D.M.V.", group: "denver" },
  { value: "The Meadowlark", label: "The Meadowlark", group: "denver" },
  { value: "The Velvet Elk Lounge", label: "The Velvet Elk Lounge", group: "denver" },

  // Denver suburb venues
  { value: "Dick's Sporting Goods Park", label: "Dick's Sporting Goods Park", group: "suburbs" },
  { value: "Fiddlers Green Amphitheatre", label: "Fiddlers Green Amphitheatre", group: "suburbs" },
  { value: "Gothic Theatre", label: "Gothic Theatre", group: "suburbs" },

  // Front Range venues (Boulder, Fort Collins, Colorado Springs, Greeley)
  { value: "Aggie Theatre", label: "Aggie Theatre", group: "front_range" },
  { value: "Black Sheep", label: "Black Sheep", group: "front_range" },
  { value: "Boulder Theater", label: "Boulder Theater", group: "front_range" },
  { value: "Broadmoor World Arena, CO Springs", label: "Broadmoor World Arena, CO Springs", group: "front_range" },
  { value: "Chautauqua Auditorium", label: "Chautauqua Auditorium", group: "front_range" },
  { value: "Folsom Field", label: "Folsom Field", group: "front_range" },
  { value: "Ford Amphitheater", label: "Ford Amphitheater", group: "front_range" },
  { value: "Fort Collins Armory", label: "Fort Collins Armory", group: "front_range" },
  { value: "Fox Theatre", label: "Fox Theatre", group: "front_range" },
  { value: "Greeley Stampede", label: "Greeley Stampede", group: "front_range" },
  { value: "Lulu's Downtown", label: "Lulu's Downtown", group: "front_range" },
  { value: "New Belgium Brewing Company", label: "New Belgium Brewing Company", group: "front_range" },
  { value: "The Lyric", label: "The Lyric", group: "front_range" },
  { value: "Undertow Show", label: "Undertow Show", group: "front_range" },
  { value: "Washington's", label: "Washington's", group: "front_range" },
  { value: "What's Left Records", label: "What's Left Records", group: "front_range" },
  
  // Mountains venues
  { value: "Belly Up Aspen", label: "Belly Up Aspen", group: "mountains" },
  { value: "Dillon Amphitheater", label: "Dillon Amphitheater", group: "mountains" },
  { value: "Ford Park, Vail", label: "Ford Park, Vail", group: "mountains" },
  { value: "Gerald R. Ford Amphitheater, Vail", label: "Gerald R. Ford Amphitheater, Vail", group: "mountains" },
  { value: "Gold Hill Inn", label: "Gold Hill Inn", group: "mountains" },
  { value: "Surf Hotel", label: "Surf Hotel", group: "mountains" },
  { value: "The Mishawaka", label: "The Mishawaka", group: "mountains" },
  { value: "The Stanley Hotel", label: "The Stanley Hotel", group: "mountains" }
];

// Helper function to get all Denver area venues
export const getDenverVenues = (): string[] => {
  return venueOptions
    .filter(venue => venue.group === "denver")
    .map(venue => venue.value);
};

// Helper function to get all Front Range venues
export const getFrontRangeVenues = (): string[] => {
  return venueOptions
    .filter(venue => venue.group === "front_range")
    .map(venue => venue.value);
};

// Helper function to get all Mountains venues
export const getMountainsVenues = (): string[] => {
  return venueOptions
    .filter(venue => venue.group === "mountains")
    .map(venue => venue.value);
};

// Legacy alias for backwards compatibility
export const getDenverBoulderVenues = getDenverVenues;

// Location suffixes for Front Range and Mountains venues (for display purposes)
// Note: Boulder Theater and Gold Hill Inn omitted as location is redundant in name
export const venueLocationSuffixes: Record<string, string> = {
  // Front Range - Boulder
  "Chautauqua Auditorium": "Boulder",
  "Folsom Field": "Boulder",
  "Fox Theatre": "Boulder",
  "Undertow Show": "Boulder",
  // Front Range - Fort Collins
  "Aggie Theatre": "Ft. Collins",
  "Fort Collins Armory": "Ft. Collins",
  "New Belgium Brewing Company": "Ft. Collins",
  "Sound Bar": "Ft. Collins",
  "The Lyric": "Ft. Collins",
  "Washington's": "Ft. Collins",
  // Front Range - Colorado Springs
  "Black Sheep": "CO Springs",
  "Ford Amphitheater": "CO Springs",
  "Lulu's Downtown": "CO Springs",
  "What's Left Records": "CO Springs",
  // Front Range - Other
  "Greeley Stampede": "Greeley",
  // Mountains
  "Belly Up Aspen": "Aspen",
  "Dillon Amphitheater": "Dillon",
  "Surf Hotel": "Buena Vista",
  "The Mishawaka": "Poudre Canyon",
  "The Stanley Hotel": "Estes Park",
  // Already has location in name, no suffix needed
  // "Gerald R. Ford Amphitheater, Vail": already includes "Vail"
};

// Helper function to get display name with location suffix for non-Denver venues
export const getVenueDisplayName = (venueName: string): string => {
  const suffix = venueLocationSuffixes[venueName];
  if (suffix) {
    return `${venueName}, ${suffix}`;
  }
  return venueName;
};

// Define the list of cheap thrills venues (smaller, more affordable venues)
export const cheapThrillsVenues = [
  "Hi-Dive", 
  "Larimer Lounge", 
  "Marquis Theater", 
  "HQ", 
  "Lost Lake Lounge",
  "City Park", 
  "Globe Hall",
  "Moe's Original BBQ",
  "Skylark Lounge"
];

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password"),
  sessionId: text("session_id").unique(),
  // 'visitor' (anonymous upvote identity), 'admin'. Checked server-side on
  // every privileged request — never accepted from a client.
  role: text("role").notNull().default("visitor"),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  sessionId: true,
}).extend({
  password: z.string().optional(),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Event schema
export const events = pgTable("events", {
  id: serial("id").primaryKey(),
  emoji: text("emoji").notNull(),
  artist: varchar("artist", { length: 75 }).notNull(),
  venue: varchar("venue", { length: 75 }).notNull(),
  date: timestamp("date").notNull(),
  summary: varchar("summary", { length: 75 }).notNull(),
  soundsLike: varchar("sounds_like", { length: 75 }).notNull(),
  genre: varchar("genre", { length: 30 }).notNull(),
  requester: varchar("requester", { length: 50 }).default('Mandi'),
  isScheduled: boolean("is_scheduled").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  upvotes: integer("upvotes").default(0),
  // Server-assigned provenance (see createdViaValues). Never accepted from
  // clients and never returned in API responses; null on pre-WP2 rows.
  createdVia: text("created_via"),
});

// How a listing entered the shared feed. Set by the server from the request
// path and actor: anonymous visitor, admin (incl. AI-assisted entry), admin
// CSV import, or approval of a discovered event.
export const createdViaValues = ["anonymous", "admin", "csv", "discovery"] as const;
export type CreatedVia = typeof createdViaValues[number];

// Create a refined insert schema with custom validation
export const insertEventSchema = createInsertSchema(events)
  .omit({
    id: true,
    isScheduled: true,
    createdAt: true,
    upvotes: true,
    createdVia: true,
  })
  .extend({
    // Add custom validation for genre to handle both formats
    genre: z.string().transform((val) => {
      // Check if it's already a valid genre
      if (genres.includes(val)) {
        return val;
      }
      
      // Try to match with a normalized version (replace slashes with commas or vice versa)
      const normalizedGenres = genres.map(g => g.replace(/,/g, '/'));
      const index = normalizedGenres.findIndex(g => g === val.replace(/,/g, '/'));
      if (index !== -1) {
        return genres[index]; // Return the canonical version
      }
      
      // Return the original value - it will be validated by zod enum below
      return val;
    }).refine((val) => genres.includes(val), {
      message: `Genre must be one of: ${genres.join(', ')}`
    }),
    
    // Add custom validation for venue to handle both predefined venues and 'other' entries
    venue: z.string().min(1, "Venue is required").max(75, "Venue must be 75 characters or less"),
    
    // Add validation for requester field
    requester: z.string().min(1, "Your name is required").max(50, "Name must be 50 characters or less")
  });

// Music edits send the full form (as before) and nothing else: ids,
// isScheduled (admin schedule/unschedule routes only), upvotes, createdAt and
// createdVia are rejected rather than silently ignored.
export const updateEventSchema = insertEventSchema.strict();

export type InsertEvent = z.infer<typeof insertEventSchema>;
// Public shape of a row: storage never selects createdVia (internal provenance).
export type Event = Omit<typeof events.$inferSelect, "createdVia">;

// Upvotes schema to track user votes
export const upvotes = pgTable("upvotes", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  eventId: integer("event_id").notNull().references(() => events.id),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUpvoteSchema = createInsertSchema(upvotes).omit({
  id: true,
  createdAt: true,
});

export type InsertUpvote = z.infer<typeof insertUpvoteSchema>;
export type Upvote = typeof upvotes.$inferSelect;

// Playlists schema for curated music collections
export const playlists = pgTable("playlists", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 100 }).notNull(),
  curator: varchar("curator", { length: 50 }).notNull(),
  spotifyUrl: varchar("spotify_url", { length: 200 }).notNull(),
  spotifyId: varchar("spotify_id", { length: 50 }), // Extracted from URL for API calls
  coverUrl: varchar("cover_url", { length: 300 }), // Auto-fetched from Spotify
  description: text("description"),
  trackCount: integer("track_count"),
  duration: integer("duration"), // in milliseconds
  followerCount: integer("follower_count"),
  featuredArtists: text("featured_artists").array(), // Array of artist names from tracks
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertPlaylistSchema = createInsertSchema(playlists)
  .omit({
    id: true,
    title: true, // Auto-fetched from Spotify API
    spotifyId: true, // Auto-extracted from URL
    coverUrl: true, // Auto-fetched from Spotify API
    description: true, // Auto-fetched from Spotify API
    trackCount: true, // Auto-fetched from Spotify API
    duration: true, // Auto-fetched from Spotify API
    followerCount: true, // Auto-fetched from Spotify API
    featuredArtists: true, // Auto-fetched from Spotify API
    isActive: true,
    createdAt: true,
    updatedAt: true,
  })
  .extend({
    spotifyUrl: z.string().url("Must be a valid Spotify URL")
      .refine((url) => url.includes("spotify.com/playlist/"), {
        message: "Must be a Spotify playlist URL"
      }),
  });

export type InsertPlaylist = z.infer<typeof insertPlaylistSchema>;
export type Playlist = typeof playlists.$inferSelect;

// Artists table for automated event discovery
export const artists = pgTable("artists", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull().unique(),
  genre: varchar("genre", { length: 50 }),
  source: varchar("source", { length: 50 }).notNull(), // 'existing', 'pitchfork', 'ohmyrockness', 'manual'
  searchPriority: varchar("search_priority", { length: 20 }).default('medium'), // 'high', 'medium', 'low'
  lastSearched: timestamp("last_searched"),
  lastFoundEvent: timestamp("last_found_event"),
  isActive: boolean("is_active").default(true),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertArtistSchema = createInsertSchema(artists)
  .omit({
    id: true,
    createdAt: true,
  })
  .extend({
    name: z.string().min(1, "Artist name is required").max(100, "Artist name must be 100 characters or less"),
    source: z.enum(['existing', 'pitchfork', 'ohmyrockness', 'manual']),
    searchPriority: z.enum(['high', 'medium', 'low']).default('medium'),
  });

export type InsertArtist = z.infer<typeof insertArtistSchema>;
export type Artist = typeof artists.$inferSelect;

// Discovered Events table for review queue
export const discoveredEvents = pgTable("discovered_events", {
  id: serial("id").primaryKey(),
  artist: varchar("artist", { length: 75 }).notNull(),
  venue: varchar("venue", { length: 75 }).notNull(),
  date: timestamp("date").notNull(),
  genre: varchar("genre", { length: 30 }).notNull(),
  status: varchar("status", { length: 20 }).default('pending'), // 'pending', 'approved', 'rejected'
  discoveredAt: timestamp("discovered_at").defaultNow(),
  discoverySource: varchar("discovery_source", { length: 50 }).default('automated'),
  confidence: integer("confidence"), // AI confidence score 1-100
  rawData: text("raw_data"), // Original discovery data for reference
  isHidden: boolean("is_hidden").default(false), // Hide rejected events from view
});

export const insertDiscoveredEventSchema = createInsertSchema(discoveredEvents)
  .omit({
    id: true,
    discoveredAt: true,
  });

export type InsertDiscoveredEvent = z.infer<typeof insertDiscoveredEventSchema>;
export type DiscoveredEvent = typeof discoveredEvents.$inferSelect;

// Discovered Artists schema
export const discoveredArtists = pgTable("discovered_artists", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  genre: text("genre").notNull(),
  source: text("source").notNull(), // 'pitchfork_best_new', 'oh_my_rockness_nyc', etc.
  description: text("description"),
  confidence: real("confidence").notNull().default(0.8),
  rawData: jsonb("raw_data"), // Store original scraped data
  isReviewed: boolean("is_reviewed").default(false),
  isApproved: boolean("is_approved"),
  reviewNotes: text("review_notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertDiscoveredArtistSchema = createInsertSchema(discoveredArtists).omit({
  id: true,
  createdAt: true,
});

export type InsertDiscoveredArtist = z.infer<typeof insertDiscoveredArtistSchema>;
export type DiscoveredArtist = typeof discoveredArtists.$inferSelect;

// Venues table for tracking all venues for potential scraping
export const venues = pgTable("venues", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull().unique(),
  location: varchar("location", { length: 100 }),
  capacity: varchar("capacity", { length: 50 }),
  website: varchar("website", { length: 200 }),
  scrapingConfig: jsonb("scraping_config"), // Store scraper configuration
  lastScraped: timestamp("last_scraped"),
  isScrapable: boolean("is_scrapable").default(false),
  priority: varchar("priority", { length: 20 }).default('medium'), // 'high', 'medium', 'low'
  source: varchar("source", { length: 50 }).notNull(), // 'existing', 'manual', 'auto_detected'
  eventCount: integer("event_count").default(0),
  lastEventDate: timestamp("last_event_date"),
  isActive: boolean("is_active").default(true),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertVenueSchema = createInsertSchema(venues)
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
  })
  .extend({
    name: z.string().min(1, "Venue name is required").max(100, "Venue name must be 100 characters or less"),
    source: z.enum(['existing', 'manual', 'auto_detected']),
    priority: z.enum(['high', 'medium', 'low']).default('medium'),
  });

export const updateVenueSchema = insertVenueSchema.partial().strict();
export type InsertVenue = z.infer<typeof insertVenueSchema>;

// Food popup events for the Amuse Bouche sister site
export const foodEvents = pgTable("food_events", {
  id: serial("id").primaryKey(),
  emoji: text("emoji").notNull().default("🍴"),
  name: text("name").notNull(),
  venue: text("venue").notNull(),
  neighborhood: text("neighborhood"),
  dateStart: text("date_start").notNull(),
  dateEnd: text("date_end"),
  startTime: text("start_time"),
  summary: text("summary").notNull(),
  cuisine: text("cuisine").notNull().default("Other"),
  price: text("price"),
  ticketUrl: text("ticket_url"),
  sourceUrl: text("source_url"),
  rawBlurb: text("raw_blurb"),
  requester: text("requester").notNull().default(""),
  upvotes: integer("upvotes").notNull().default(0),
  soldOut: boolean("sold_out").notNull().default(false),
  announcedAt: text("announced_at"),
  selloutRisk: integer("sellout_risk"),
  isRecurring: boolean("is_recurring").notNull().default(false),
  recurrenceLabel: text("recurrence_label"),
  recurrenceRule: jsonb("recurrence_rule").$type<RecurrenceRule>(),
  instanceNotes: jsonb("instance_notes").$type<Record<string, string>>(),
  instanceTitles: jsonb("instance_titles").$type<Record<string, string>>(),
  excludedDates: jsonb("excluded_dates").$type<string[]>(),
  // The date of the most recent occurrence a human explicitly confirmed as
  // real — only meaningful when recurrenceRule.monthlyMode is 'tbd'. Lets one
  // specific occurrence show its real date while later, not-yet-announced
  // occurrences still show "Verify date". Set via the "Verify this date"
  // action (or auto-set when correcting an unverified occurrence's date),
  // not by any date-math inference — see expandRecurringEvents.
  verifiedThroughDate: text("verified_through_date"),
  // Weekday subset (0=Sun..6=Sat) a bounded date-range event actually runs
  // on — e.g. a theatre run Sept-Dec that's only Thu/Fri/Sat. Only
  // meaningful when isRecurring is false and dateEnd differs from
  // dateStart (Range mode); null means every day in the range is active,
  // same as before this field existed. Orthogonal to recurrenceRule, which
  // covers indefinite series instead of a bounded span.
  activeWeekdays: jsonb("active_weekdays").$type<number[]>(),
  // Set by the "End series" row action — caps the series so no occurrence
  // on or after this date is generated, while the row (and its past
  // occurrences) stays intact. Independent of recurrenceRule.until (a
  // user-authored end typed into the recurrence picker): this field works
  // uniformly even for legacy rows that only have a free-text
  // recurrenceLabel and no structured recurrenceRule to attach `until` to.
  // See expandRecurringEvents.
  seriesEndDate: text("series_end_date"),
  createdAt: timestamp("created_at").defaultNow(),
  createdVia: text("created_via"), // server-assigned provenance; see createdViaValues
});

// ── Field rules shared by the Food and Art listing schemas ────────────────
// Caps sit well above the largest values in production data (Oct 2026: name
// 78, venue 63, summary 200, URLs 565, raw blurb 26,635 chars) so no existing
// listing fails, while a public submission can't post megabytes of text.
const isoDateString = z.string().regex(/^\d{4}-\d{1,2}-\d{1,2}$/, "Use YYYY-MM-DD dates")
  .refine((v) => {
    const [y, m, d] = v.split("-").map(Number);
    const probe = new Date(0);
    probe.setUTCFullYear(y, m - 1, d); // Date.UTC would map years 0–99 to 19xx
    return probe.getUTCFullYear() === y && probe.getUTCMonth() === m - 1 && probe.getUTCDate() === d;
  }, "Not a real calendar date");
// Optional date fields are stored as "" when unset.
const isoDateOrEmpty = z.union([z.literal(""), isoDateString]);
// Per-occurrence notes/titles: { "YYYY-MM-DD": text }.
const perDateText = z.record(isoDateString, z.string().max(500, "Occurrence notes must be 500 characters or less"))
  .refine((r) => Object.keys(r).length <= 100, "Too many per-date entries");

const listingFieldRules = {
  emoji: z.string().max(20).optional(),
  name: z.string().min(1, "Event name is required").max(200, "Event name must be 200 characters or less"),
  venue: z.string().min(1, "Venue is required").max(200, "Venue must be 200 characters or less"),
  neighborhood: z.string().max(100).nullable().optional(),
  dateStart: isoDateString,
  dateEnd: isoDateOrEmpty.nullable().optional(),
  startTime: z.string().max(20).nullable().optional(),
  summary: z.string().max(400, "Description must be 400 characters or less"),
  price: z.string().max(100).nullable().optional(),
  ticketUrl: z.string().max(2000).nullable().optional(),
  sourceUrl: z.string().max(2000).nullable().optional(),
  rawBlurb: z.string().max(30000).nullable().optional(),
  requester: z.string().min(1, "Your name is required").max(100, "Name must be 100 characters or less"),
  announcedAt: z.string().max(50).nullable().optional(),
  recurrenceLabel: z.string().max(100).nullable().optional(),
  recurrenceRule: recurrenceRuleSchema.nullable().optional(),
  instanceNotes: perDateText.nullable().optional(),
  instanceTitles: perDateText.nullable().optional(),
  excludedDates: z.array(isoDateString).max(500).nullable().optional(),
  verifiedThroughDate: isoDateOrEmpty.nullable().optional(),
  activeWeekdays: z.array(z.number().int().min(0).max(6)).max(7).nullable().optional(),
  seriesEndDate: isoDateOrEmpty.nullable().optional(),
};

// Edits: same rules, every field optional (partial updates such as the
// sold-out toggle), and strict — any other key (id, upvotes, createdAt,
// createdVia, or anything unexpected) rejects the whole edit with a 400
// rather than being silently dropped. Requester is optional-and-
// unvalidated-for-emptiness here so a legacy row can always be re-saved.
const listingUpdateOverrides = {
  requester: z.string().max(100).optional(),
};

export const insertFoodEventSchema = createInsertSchema(foodEvents).omit({
  id: true,
  upvotes: true,
  createdAt: true,
  createdVia: true,
}).extend({
  ...listingFieldRules,
  cuisine: z.string().min(1, "Cuisine type is required").max(100),
});

export const updateFoodEventSchema = insertFoodEventSchema.partial().extend(listingUpdateOverrides).strict();

export type InsertFoodEvent = z.infer<typeof insertFoodEventSchema>;
export type FoodEvent = Omit<typeof foodEvents.$inferSelect, "createdVia">;

// ── Artistry & Nerdery Live ────────────────────────────────────────────────

// FORMAT — what kind of experience this is. Kept small and closed (the
// primary single-select filter/nav) precisely because it's a format axis,
// not a subject axis — "Science & Nature" and "Wellness & Community" used to
// live here too, but they were subjects wearing a format's clothing (a
// science TALK and a science-museum PARTY both got stuck in the same bucket
// as the science subject won the tiebreak — see the old parseArtBlurb
// prompt's "subject beats format" rule). Subject now lives in `tags` below,
// so an event can be Talks & Lectures + [Science, Nature & Outdoors] and
// still coexist with a Film & Cinema + [Science] screening, instead of both
// being flattened into one "Science & Nature" bucket. See
// scripts/introduce-topic-tags.ts for the migration that split the old
// category values out.
export const artCategories = [
  "Book Clubs", "Comedy & Storytelling", "Dance & Movement",
  "Film & Cinema", "Galleries & Exhibitions", "Games",
  "Markets & Pop-Ups", "Music & Performance", "Parties & Social",
  "Talks & Lectures", "Theater & Musicals", "Tours & Outings",
  "Workshops & Classes"
] as const;
export type ArtCategory = typeof artCategories[number];

// TOPIC — what this is actually about, orthogonal to format. Multi-select:
// an event can carry several (a train-ride tour tagged both "Trains" and
// "Nature & Outdoors"). Free-growing in practice (the `tags`
// column is just text[], not a DB enum) — this list is the curated set
// offered in the picker UI, not a hard ceiling.
export const artTopicTags = [
  "Architecture", "Art", "Astronomy",
  "Birding", "Craft", "Culture",
  "Family", "Film", "Food & Drink", "Fundraisers & Causes",
  "History", "Holiday", "Horror", "LGBTQ+",
  "Literature", "Music", "Nature & Outdoors", "Pets",
  "Photography", "Politics", "Science", "Sport", "Tech", "Trains", "Wellness", "Wildlife", "Writing",
] as const;
export type ArtTopicTag = typeof artTopicTags[number];

export const artEvents = pgTable("art_events", {
  id: serial("id").primaryKey(),
  emoji: text("emoji").notNull().default("🎨"),
  name: text("name").notNull(),
  venue: text("venue").notNull(),
  neighborhood: text("neighborhood"),
  dateStart: text("date_start").notNull(),
  dateEnd: text("date_end"),
  startTime: text("start_time"),
  summary: text("summary").notNull(),
  category: text("category").notNull().default("Other"),
  // Topic tags — see artTopicTags above. Orthogonal to category (format).
  tags: text("tags").array().notNull().default([]),
  price: text("price"),
  ticketUrl: text("ticket_url"),
  sourceUrl: text("source_url"),
  rawBlurb: text("raw_blurb"),
  requester: text("requester").notNull().default(""),
  upvotes: integer("upvotes").notNull().default(0),
  soldOut: boolean("sold_out").notNull().default(false),
  announcedAt: text("announced_at"),
  selloutRisk: integer("sellout_risk"),
  isRecurring: boolean("is_recurring").notNull().default(false),
  recurrenceLabel: text("recurrence_label"),
  recurrenceRule: jsonb("recurrence_rule").$type<RecurrenceRule>(),
  instanceNotes: jsonb("instance_notes").$type<Record<string, string>>(),
  instanceTitles: jsonb("instance_titles").$type<Record<string, string>>(),
  excludedDates: jsonb("excluded_dates").$type<string[]>(),
  // See foodEvents.verifiedThroughDate — same meaning here.
  verifiedThroughDate: text("verified_through_date"),
  // See foodEvents.activeWeekdays — same meaning here.
  activeWeekdays: jsonb("active_weekdays").$type<number[]>(),
  // See foodEvents.seriesEndDate — same meaning here.
  seriesEndDate: text("series_end_date"),
  createdAt: timestamp("created_at").defaultNow(),
  createdVia: text("created_via"), // server-assigned provenance; see createdViaValues
});

export const insertArtEventSchema = createInsertSchema(artEvents).omit({
  id: true,
  upvotes: true,
  createdAt: true,
  createdVia: true,
}).extend({
  ...listingFieldRules,
  category: z.string().min(1, "Category is required").max(100),
  tags: z.array(z.string().max(50)).max(20).default([]),
});

export const updateArtEventSchema = insertArtEventSchema.partial().extend(listingUpdateOverrides).strict();

export type InsertArtEvent = z.infer<typeof insertArtEventSchema>;
export type ArtEvent = Omit<typeof artEvents.$inferSelect, "createdVia">;

// ── Restaurants (Best of Denver) ─────────────────────────────────────────────

export const denverNeighborhoods = [
  'Arvada',
  'Aurora',
  'Baker & South Broadway',
  'Boulder',
  'Capitol Hill & Uptown',
  'Centennial',
  'Cherry Creek & Glendale',
  'Commerce City',
  'Downtown & LoDo',
  'DTC & Tech Center',
  'Englewood',
  'Federal Blvd',
  'Golden',
  'Greenwood Village',
  'Highlands & LoHi',
  'Lakewood',
  'Littleton',
  'RiNo & Five Points',
  "Sloan's Lake",
  'Stapleton & Central Park',
  'Sunnyside & Berkeley',
  'Thornton',
  'University Hills',
  'Wash Park & Platt Park',
  'Westminster',
  'Wheat Ridge',
  'Other',
] as const;
export type DenverNeighborhood = typeof denverNeighborhoods[number];

// ── Denver-metro region taxonomy ────────────────────────────────────────────
// Shared by Best of Denver's restaurant filter and the Amuse-Bouche/
// Artistry-Nerdistry feeds' Region filter. Groups the neighborhoods above
// into a broad tier — Denver / Suburbs / Front Range / Mountains — plus,
// within Denver proper, a specific named neighborhood. Best of Denver's
// restaurant `neighborhood` field is a controlled value already drawn from
// denverNeighborhoods (see RESTAURANT_NEIGHBORHOOD_BROAD_REGION below for its
// direct lookup); Amuse-Bouche/Artistry-Nerdistry events carry free text
// instead, so they classify it by keyword match (see matchesRegionFilter in
// eventUtils.ts). "Denver" is a genuine default there: text that doesn't
// match anything more specific (bare "Denver", "Various", "Golden Triangle",
// "City Park") still counts as Denver at the broad tier, it just doesn't get
// sorted into one of the 12 named neighborhoods below.
export const denverProperNeighborhoods = [
  'Baker & South Broadway',
  'Capitol Hill & Uptown',
  'Cherry Creek & Glendale',
  'Downtown & LoDo',
  'Federal Blvd',
  'Highlands & LoHi',
  'RiNo & Five Points',
  "Sloan's Lake",
  'Stapleton & Central Park',
  'Sunnyside & Berkeley',
  'University Hills',
  'Wash Park & Platt Park',
] as const;
export type DenverProperNeighborhood = typeof denverProperNeighborhoods[number];

export const denverMetroSuburbs = [
  'Arvada',
  'Aurora',
  'Centennial',
  'Commerce City',
  'DTC & Tech Center',
  'Englewood',
  'Greenwood Village',
  'Lakewood',
  'Littleton',
  'Thornton',
  'Westminster',
  'Wheat Ridge',
] as const;
export type DenverMetroSuburb = typeof denverMetroSuburbs[number];

export const frontRangeCities = [
  'Boulder',
  'Broomfield',
  'Colorado Springs',
  'Erie',
  'Fort Collins',
  'Golden',
  'Greeley',
  'Larkspur',
  'Longmont',
  'Louisville',
  'Loveland',
  'Lyons',
] as const;
export type FrontRangeCity = typeof frontRangeCities[number];

export type MetroBroadRegion = "denver" | "suburbs" | "front_range" | "mountains";

// Direct lookup from a Best of Denver restaurant's controlled `neighborhood`
// value to its broad region tier — unlike the free-text classifier in
// eventUtils.ts, this doesn't need to guess: the value is already precise.
// No restaurant neighborhood is ever a mountain town, so that tier never
// appears here. "Other" (a real, selectable value — see denverNeighborhoods)
// counts as Denver, matching the same "assume Denver unless proven
// otherwise" default the free-text classifier uses for ambiguous text. A
// missing key here is a compile error (TS enforces every DenverNeighborhood
// is covered), so a new neighborhood can't silently fall through unclassified.
export const RESTAURANT_NEIGHBORHOOD_BROAD_REGION: Record<DenverNeighborhood, Exclude<MetroBroadRegion, "mountains">> = {
  'Baker & South Broadway': 'denver',
  'Capitol Hill & Uptown': 'denver',
  'Cherry Creek & Glendale': 'denver',
  'Downtown & LoDo': 'denver',
  'Federal Blvd': 'denver',
  'Highlands & LoHi': 'denver',
  'RiNo & Five Points': 'denver',
  "Sloan's Lake": 'denver',
  'Stapleton & Central Park': 'denver',
  'Sunnyside & Berkeley': 'denver',
  'University Hills': 'denver',
  'Wash Park & Platt Park': 'denver',
  'Other': 'denver',
  'Arvada': 'suburbs',
  'Aurora': 'suburbs',
  'Centennial': 'suburbs',
  'Commerce City': 'suburbs',
  'DTC & Tech Center': 'suburbs',
  'Englewood': 'suburbs',
  'Greenwood Village': 'suburbs',
  'Lakewood': 'suburbs',
  'Littleton': 'suburbs',
  'Thornton': 'suburbs',
  'Westminster': 'suburbs',
  'Wheat Ridge': 'suburbs',
  'Boulder': 'front_range',
  'Golden': 'front_range',
};

export const restaurantPricePoints = ['$', '$$', '$$$', '$$$$'] as const;
export type RestaurantPricePoint = typeof restaurantPricePoints[number];

export const restaurants = pgTable("restaurants", {
  id: serial("id").primaryKey(),
  emoji: text("emoji").notNull().default("🍽️"),
  name: text("name").notNull(),
  description: text("description").notNull(),
  cuisine: text("cuisine").array().notNull(),
  pricePoint: text("price_point").notNull(),
  neighborhood: text("neighborhood").notNull(),
  hotNew: boolean("hot_new").notNull().default(false),
  michelinStar: boolean("michelin_star").notNull().default(false),
  jamesBeard: boolean("james_beard").notNull().default(false),
  fixture: boolean("fixture").notNull().default(false),
  foodTruck: boolean("food_truck").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertRestaurantSchema = createInsertSchema(restaurants).omit({
  id: true,
  createdAt: true,
}).extend({
  emoji: z.string().max(20).optional(),
  name: z.string().min(1, "Restaurant name is required").max(200),
  description: z.string().min(1, "Description is required").max(1000),
  cuisine: z.array(z.string().max(50)).min(1, "At least one cuisine tag is required").max(20),
  pricePoint: z.string().min(1, "Price point is required").max(10),
  neighborhood: z.string().min(1, "Neighborhood is required").max(100),
  hotNew: z.boolean().optional().default(false),
  jamesBeard: z.boolean().optional().default(false),
  fixture: z.boolean().optional().default(false),
});

export const updateRestaurantSchema = insertRestaurantSchema.partial().strict();

export type InsertRestaurant = z.infer<typeof insertRestaurantSchema>;
export type Restaurant = typeof restaurants.$inferSelect;
export type Venue = typeof venues.$inferSelect;

// ── Rate limits & AI usage ──────────────────────────────────────────────────
// Shared counters so limits hold across serverless instances (an in-memory
// counter would reset per instance). One row per (bucket, window), e.g.
// ('ai-visitor:<hmac of IP>', '2026-10-13T17') or ('ai-anon-budget-cents',
// '2026-10-13'). Incremented atomically with INSERT ... ON CONFLICT ...
// RETURNING; rows are disposable after a few days (see server/rate-limit.ts).
export const rateLimitCounters = pgTable("rate_limit_counters", {
  bucket: text("bucket").notNull(),
  windowKey: text("window_key").notNull(),
  count: integer("count").notNull().default(0),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [primaryKey({ columns: [t.bucket, t.windowKey] })]);

// Aggregate daily counts per AI endpoint/actor/outcome for spotting abuse
// (e.g. many parses with no matching new events). No submissions, IPs, or
// session identifiers are stored here.
export const aiUsageDaily = pgTable("ai_usage_daily", {
  day: text("day").notNull(),            // America/Denver date, YYYY-MM-DD
  endpoint: text("endpoint").notNull(),  // e.g. "parse-blurb"
  actor: text("actor").notNull(),        // "anonymous" | "admin"
  outcome: text("outcome").notNull(),    // "succeeded" | "failed" | "rate_limited" | "daily_limited" | "rejected_input"
  count: integer("count").notNull().default(0),
}, (t) => [primaryKey({ columns: [t.day, t.endpoint, t.actor, t.outcome] })]);
