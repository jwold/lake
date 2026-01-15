# Lake Roadmap

Future features and enhancements for the Lake RSS directory.

## Current Features ✅

- **Custom Feed Builder**: Users can browse categories, select individual feeds, and download custom OPML files
- **Category Organization**: Feeds organized by topic (Technology, Business, Personal, etc.)
- **Search Functionality**: Search across all feeds on the /feeds page
- **Platform-Agnostic**: Separate pages for web services and native apps across all platforms

## Planned Features

### 1. Article Preview System

**Description**: Display recent article titles and summaries for each feed, helping users decide which feeds to subscribe to.

**Technical Requirements**:
- RSS/Atom feed parser (e.g., `xml2js`, `feedparser`)
- Backend API to fetch and cache feed data
- Cron job or scheduled task to refresh feed content
- Database to store article metadata
- Rate limiting to respect feed server resources

**Implementation Considerations**:
- Cache articles to reduce API calls to external feeds
- Handle various feed formats (RSS 2.0, Atom, JSON Feed)
- Display 3-5 most recent articles per feed
- Graceful error handling for unavailable feeds

**User Experience**:
- Preview cards expand to show recent articles
- Click article titles to read on original site
- Visual indicator of how recently feed was updated

---

### 2. User Accounts & Feed Tracking

**Description**: Allow users to create accounts to track which feeds they've already subscribed to and discover new additions to the directory.

**Technical Requirements**:
- Authentication system (consider Supabase Auth, Auth.js, or similar)
- User database table
- User-feed relationship table
- Session management
- Privacy policy and data handling considerations

**Features**:
- Mark feeds as "subscribed" or "saved"
- See which feeds are new since last visit
- Get notifications when new feeds are added to categories you follow
- Export history of all your OPML downloads
- Sync preferences across devices

**Implementation Considerations**:
- Keep authentication simple (email/password or social auth)
- Don't require accounts for basic browsing
- Privacy-first approach - minimal data collection
- Option to use service anonymously

---

### 3. Master Feed Subscription

**Description**: An RSS feed that users can subscribe to in their reader to get notified whenever new feeds are added to the Lake directory.

**Technical Requirements**:
- Generate RSS/Atom feed dynamically from new additions
- Track when feeds are added to `blogs.json`
- Include feed metadata: title, author, category, description
- Update mechanism when new feeds are added

**Feed Structure**:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Lake - New Feeds</title>
    <description>Stay updated with the latest RSS feeds added to Lake</description>
    <link>https://lake.example.com/feeds</link>
    <item>
      <title>New Feed Added: [Feed Name]</title>
      <description>[Feed description] - Category: [Category Name]</description>
      <link>[Feed URL]</link>
      <pubDate>[Date Added]</pubDate>
      <category>[Category]</category>
    </item>
  </channel>
</rss>
```

**Implementation Options**:
- **Option A**: Manual update - Generate feed when adding new blogs
- **Option B**: Git-based - Use GitHub commits to track additions
- **Option C**: Database-driven - Store feed additions with timestamps

**User Experience**:
- Subscribe link on homepage and feeds page
- Each item in master feed links to the original feed's subscribe URL
- Filter master feed by category (e.g., `/feed?category=tech`)

---

### 4. Curated Feed Sets (Partially Implemented)

**Status**: Data structure exists in `sets.json` but no UI integration

**Description**: Pre-configured collections of feeds around specific themes (e.g., "Apple News", "Indie Web", "Long-form Writing").

**Remaining Work**:
- Create UI on homepage or dedicated `/sets` page
- Display set cards with descriptions
- One-click download of entire set as OPML
- Allow users to preview feeds in a set before downloading
- Possibly allow user-created public sets (with moderation)

**Technical Requirements**:
- Already have data structure in `sets.json`
- Need set detail page showing all included feeds
- Download functionality (similar to current OPML export)

---

## Future Enhancements

### 5. Feed Quality Indicators
- Show update frequency (daily, weekly, monthly)
- Indicate if feed is still active (last updated within X days)
- Community ratings or endorsements

### 6. Advanced Filtering
- Filter by update frequency
- Filter by platform (if feed has mobile apps)
- Filter by language
- Filter by content type (articles, podcasts, videos)

### 7. Discovery Features
- "Similar feeds" recommendations
- "If you like X, try Y" suggestions based on feed relationships
- Trending feeds (based on recent downloads)

### 8. Import OPML
- Allow users to upload their current OPML file
- Show which feeds in Lake match their subscriptions
- Suggest new feeds based on what they already read

### 9. API Access
- Public API for feed directory
- Allow other services to integrate Lake's curated list
- RSS reader apps could use Lake as a discovery source

---

## Technical Debt & Improvements

### Accessibility
- Add proper ARIA roles to interactive elements
- Keyboard navigation for feed selection
- Screen reader testing and improvements

### Performance
- Implement virtual scrolling for large feed lists
- Lazy load feed categories
- Optimize initial page load time

### Data Management
- Move from JSON files to database (consider when scale increases)
- Admin interface for adding/editing feeds
- Validation pipeline for new feed submissions

---

## Community & Growth

### Feed Submission System
- Public form for suggesting new feeds
- Review/moderation workflow
- Criteria for feed inclusion

### Blog/Newsletter
- Share interesting feeds weekly
- Interview feed creators
- Tips for RSS readers

### Analytics (Privacy-Focused)
- Which categories are most popular
- Which feeds are downloaded most
- Inform future category additions

---

## Timeline

**Phase 1 (Current)**: Core directory with manual OPML export ✅

**Phase 2 (3-6 months)**:
- Complete Sets UI integration
- Implement Master Feed

**Phase 3 (6-12 months)**:
- User accounts and tracking
- Feed submission system

**Phase 4 (12+ months)**:
- Article preview system
- Advanced filtering and discovery
- API access
