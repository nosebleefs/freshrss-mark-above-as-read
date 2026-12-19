# FreshRSS Mark Above as Read

A small user extension that marks the selected article and all loaded articles above it as read, in the current Normal view.

## Version 0.1.3

The blue button shows an upward arrow beside article lines and a check mark. It marks the current article and all loaded articles above it as read. Moving the pointer to another row hides the previous button immediately. Keyboard users can still tab to the control.

The button sits vertically centred in its own slot beside the timestamp. When the date shares a block with the title, the button follows that block so a second line cannot pull it down. Touchscreens keep the always-visible 44px target.

To upgrade, replace the installed extension folder with the one from this version and reload FreshRSS. Refresh cached assets if the old button still appears.

## Features

- Desktop: hover or focus an article row to reveal the button.
- Touch devices including iPad: a persistent compact button with a 44px touch target.
- Includes the selected article, even if already read; skips already-read entries.
- Uses FreshRSS's native read batching and respects the displayed list (including labels, categories and searches).
- Confirmation for more than 100 unread articles.
- Detects newly loaded rows and requires no database changes or core patches.

## Installation

Download and extract the repository ZIP. Copy only the inner `xExtension-MarkAboveAsRead` directory into your FreshRSS `extensions/` directory. For Docker, use the persistent host directory mapped to `/var/www/FreshRSS/extensions`.

Check that the file is at `extensions/xExtension-MarkAboveAsRead/metadata.json`. Enable **Mark Above as Read** in FreshRSS extension settings and reload the page.

## Scope and compatibility

This is a preview (0.1.3), reviewed against FreshRSS's upstream `edge` Normal view and native `mark_previous_read()` function. It has not been integration-tested against a deployed FreshRSS version or on physical iPad hardware. It works on loaded rows in their displayed order only, not earlier unloaded pages. Theme and responsive layout adjustments may be necessary. The extension intentionally has no effect in anonymous sessions or unsupported views. Read status is shared across labels by FreshRSS itself.

## Manual test checklist

1. Use a small test feed or label with five unread rows; click row three. Verify the first three become read and the last two remain unread.
2. Repeat with a previously read selected row, and across a date divider.
3. Verify that an unrelated article in another feed is not marked read.
4. Load more entries and check that new rows receive a button.
5. Repeat in ascending order to verify the action follows visual position rather than publication date.
6. Test iPad Safari in portrait and landscape, with and without a keyboard; check that tapping does not open the article.
7. Check a long title and timestamp. Confirm that the icon leaves the date visible and the date stays in place on hover.
8. Check light and dark themes, keyboard focus, reduced motion and the persistent touch button.
9. Click a button with the mouse and hover another row. Check that only the new row shows a button. Try a tall row with a thumbnail and a two-line title.
10. Reload and verify persistence and unread counters.

## References

- [FreshRSS source](https://github.com/FreshRSS/FreshRSS), which provides the native read operation.
- [Mark Previous as Read](https://github.com/kalvn/freshrss-mark-previous-as-read), a related extension. This project is a separate implementation, not a fork.

## License

Licensed under the [GNU General Public License, version 2](LICENSE) (GPL-2.0-only).
