# Pull Request Template

Thank you for contributing to the LTP Bridge extension! Please follow this template to help us review and merge your changes efficiently.

## Description

Please include a summary of the changes and the problem being addressed. Include the relevant issue number if applicable.

```
Fixes #[issue-number]
```

### Type of Change
- [ ] Bug fix (non-breaking change which fixes an issue)
- [ ] New feature (non-breaking change which adds functionality)
- [ ] Breaking change (fix or feature that would cause existing functionality to not work as expected)
- [ ] Documentation update
- [ ] Performance improvement
- [ ] Code refactoring
- [ ] Other: _______________

## Testing

Please describe the testing you've performed to verify your changes:

### Test Environment
- VSCode Version: 
- OS: 
- LTP Bridge Version: 

### Test Cases
1. 
2. 
3. 

### Manual Testing Steps
Outline the steps you took to manually test the changes:

## Checklist

Before submitting, please ensure you've completed the following:

### Code Quality
- [ ] Code follows the existing style guidelines
- [ ] Self-review completed using the "Review Code" section below
- [ ] Comments added for complex logic
- [ ] No debug code or console.logs left in code
- [ ] Error handling implemented appropriately

### Functionality
- [ ] All automated tests pass
- [ ] New functionality tested manually
- [ ] Existing functionality still works after changes
- [ ] Edge cases considered and handled
- [ ] Performance impact evaluated

### Documentation
- [ ] Updated relevant documentation files
- [ ] Added comments for public APIs
- [ ] Updated README if needed
- [ ] Added or updated examples if necessary

### Files Changed
- [ ] Review all file changes for completeness
- [ ] Ensure no unintended files are included
- [ ] Check for sensitive information in changes

## Review Code

Before submitting, please review your code using these guidelines:

### Best Practices
- [ ] Functions are small and focused
- [ ] Variable names are clear and meaningful
- [ ] Code is DRY (Don't Repeat Yourself)
- [ ] Proper error handling implemented
- [ ] Security considerations addressed

### TypeScript Specific
- [ ] Proper type annotations used
- [ ] No `any` types used unnecessarily
- [ ] Null/undefined checks implemented where needed
- [ ] Async/await used appropriately

### VSCode Extension Specific
- [ ] Resources are properly disposed
- [ ] Event subscriptions are cleaned up
- [ ] Configuration is handled properly
- [ ] UI elements follow VSCode patterns

## Screenshots (if applicable)

If your changes affect the UI, please include screenshots showing the before and after:

**Before:**
[Insert screenshot]

**After:**
[Insert screenshot]

## Additional Context

Add any other context about the changes here. Links to related issues, design documents, or other resources are helpful.

## Requested Reviewers

If you know specific maintainers who should review this PR, mention them here:

@maintainer1 @maintainer2

---

## For Maintainers (to be filled during review)

### Merge Readiness Checklist
- [ ] Code review completed by at least one maintainer
- [ ] All requested changes addressed
- [ ] Automated tests passing
- [ ] Manual testing verified by maintainer
- [ ] Documentation updated
- [ ] Breaking changes documented
- [ ] Changelog entry added if necessary

### Release Notes
- [ ] Release notes prepared for next version
- [ ] Breaking changes highlighted
- [ ] Migration guide provided if necessary

---

## Author

**Rasya Andrean**
- GitHub: [@rasyaandrean](https://github.com/rasyaandrean)
- Email: rasyaandrean@outlook.co.id

Thank you for your contribution to LTP Bridge!