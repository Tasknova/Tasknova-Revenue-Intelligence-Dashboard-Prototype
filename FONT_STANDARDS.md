# Font Standards for Tasknova AI

## Typography Scale (Consistent Across All Views)

### Page Headers
- **Main page title**: `text-lg font-semibold text-gray-900`
- **Subtitle/description**: `text-sm text-gray-600`

### Section Headers
- **Section titles**: `text-sm font-semibold text-gray-900`
- **Section subtitles**: `text-xs text-gray-600`

### Content Text
- **Card titles**: `text-sm font-medium text-gray-900`
- **Body text**: `text-sm text-gray-700` or `text-sm text-gray-900`
- **Secondary text**: `text-xs text-gray-600`
- **Metadata**: `text-xs text-gray-500`

### Buttons
- **Primary buttons**: `h-8 text-xs` (header actions)
- **Secondary buttons**: `h-7 text-xs` (inline actions)
- **Button text weight**: `font-medium` (inherit from button element)

### Tabs
- **Tab text**: `text-sm`
- **Active tab**: `font-medium text-blue-600`
- **Inactive tab**: `text-gray-600`

### Badges
- **All badges**: `text-xs px-1.5 py-0 h-5` or `text-xs px-2 py-0.5`

### Input Fields
- **All inputs**: `h-9 text-sm` (forms)
- **Search inputs**: `h-8 text-sm` (header search)
- **Labels**: `text-sm font-medium`

### Navigation
- **Sidebar items**: `text-sm`
- **Sidebar active**: `font-medium`

### Stats/Metrics
- **Large numbers**: `text-xl font-semibold` or `text-2xl font-semibold`
- **Small numbers**: `text-sm font-semibold`
- **Stat labels**: `text-xs text-gray-600`

## DO NOT USE
- ❌ `text-base` - Use `text-sm` instead
- ❌ `text-md` - Use `text-sm` instead  
- ❌ `font-bold` - Use `font-semibold` or `font-medium`
- ❌ Mixing font sizes within similar components

## Key Principles
1. **Consistency**: Same component = Same font size across all views
2. **Hierarchy**: Clear distinction between headers, body, and metadata
3. **Scale**: Limited scale (xs, sm, lg, xl, 2xl only)
4. **Weight**: Only use regular (400), medium (500), semibold (600)
