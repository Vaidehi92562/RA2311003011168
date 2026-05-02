# Notification System Design

## Stage 1: Priority Notification Strategy

The notification platform receives high-volume campus updates related to placements, results, and events. To help students focus on the most important unread information, the system ranks notifications using a deterministic priority model.

### Priority Order

1. Placement
2. Result
3. Event

Placement notifications are ranked highest because they may contain time-sensitive hiring opportunities. Result notifications are ranked second because they affect academic tracking. Event notifications are ranked third because they are usually informational.

### Ranking Formula

Each notification receives a priority score based on two factors:

- Notification type weight
- Notification timestamp recency

Type weights:

- Placement = 3
- Result = 2
- Event = 1

The system sorts notifications in descending order of priority score. If two notifications have the same type, the newer notification appears first.

## Maintaining Top N Efficiently

For the frontend implementation, the application fetches notifications from the provided API and sorts them locally using the priority rules. The user can select how many top priority notifications should be displayed using the "Top N Priority" filter.

For a production-scale system with continuous incoming notifications, the recommended approach is:

- Maintain a priority queue or max heap.
- Insert each new notification using its computed priority score.
- Keep only the top N items in memory for fast display.
- Recompute the view whenever filters or read/unread status changes.

This avoids repeatedly sorting a very large notification list.

## Stage 2: Frontend Architecture

The frontend is implemented as a responsive React application using Material UI only for styling.

### Main Features

- Displays all notifications.
- Displays priority notifications separately.
- Supports limited top N priority display.
- Supports filtering by notification type.
- Supports pagination through API query parameters.
- Distinguishes between new and already viewed notifications.
- Stores viewed notification IDs in browser localStorage.
- Handles loading and error states clearly.
- Runs on http://localhost:3000.

## API Integration

The frontend calls the provided protected notification endpoint:

GET /evaluation-service/notifications

Supported query parameters:

- limit
- page
- notification_type

The access token is stored in browser localStorage and attached to API requests using the Authorization Bearer header.

## Logging Middleware Integration

A reusable logging package is implemented in the `logging_middleware` folder. It exports a reusable function:

Log(stack, level, package, message)

The frontend imports this package and calls it across the application lifecycle.

### Logging Usage Areas

- API request start
- API response status
- API failure
- Notification sorting
- Hook state updates
- Viewed notification state changes
- Access token save event

### Valid Frontend Packages Used

- api
- component
- hook
- state
- auth
- utils

## Error Handling

The application avoids silent failures. API errors are caught and displayed through a Material UI Alert component. Logging is also triggered when a failure occurs so that the issue can be tracked through the logging middleware.

## User Experience Considerations

The dashboard uses a clean two-column layout on desktop and a stacked layout on mobile. Priority notifications are visually separated from all notifications. Cards use chips to highlight notification type, priority rank, and viewed status.

## Production Readiness

The solution is structured into reusable modules:

- `src/api` for API calls
- `src/hooks` for application state and data flow
- `src/components` for reusable UI components
- `src/pages` for page-level layout
- `src/utils` for ranking and formatting logic
- `logging_middleware` for reusable observability logic

This structure improves readability, maintainability, and testability.
