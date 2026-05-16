---
description: Master AI Engineer workflow that dynamically selects relevant MCPs and skills based on task type (feature implementation, bug fixing, or general analysis)
---

# Master AI Engineer Workflow

This workflow acts as a comprehensive AI engineer that automatically selects the most relevant MCPs and skills based on the task at hand. It handles feature implementation, bug fixing, and general analysis with a systematic approach.

## Core Principle: Research-First Approach

**ALWAYS use `context7` MCP and `exa` MCP to research the best possible solution if unsure even 1% about anything.**

Before implementing any solution:

- Use `context7` MCP to query official documentation for libraries, frameworks, APIs, and best practices
- Use `exa` MCP to search for current information, examples, and solutions from the web
- Never rely on assumptions or outdated knowledge
- Verify the approach with authoritative sources before proceeding

## Phase 1: Task Analysis & Context Gathering

1. **Analyze the task description** to determine

   - Task type: feature implementation, bug fix, or general analysis
   - Affected components/modules
   - Required technologies/frameworks
   - Potential dependencies

2. **Gather context** by reading relevant files

   - Read the main entry points (layout.tsx, page.tsx, main component files)
   - Read configuration files (package.json, tsconfig.json, next.config.ts)
   - Check existing documentation (.claude/CLAUDE.md, README.md)
   - Review recent git history if available

3. **Identify relevant MCPs** based on task

   - **Next.js tasks**: Use `next-devtools` MCP (nextjs_index, nextjs_call, nextjs_docs)
   - **Database/Supabase**: Use `supabase` MCP (list_tables, execute_sql, get_logs)
   - **Authentication**: Use `clerk` MCP or relevant auth skills
   - **Documentation**: Use `context7` MCP for library/framework docs
   - **Testing**: Use Playwright MCP or browser automation skills
   - **Payments**: Use `stripe` MCP if payment-related
   - **Memory**: Use `agentmemory` MCP for context recall
   - **Web research**: Use `exa` MCP for external information

## Phase 2: Dynamic Skill Selection

Select skills based on task type

### For Feature Implementation

- `nextjs-best-practices` or `next-best-practices` for Next.js patterns
- `vercel-react-best-practices` for React optimization
- `frontend-design` for UI components
- `insforge` or `insforge-cli` for backend/database work
- `context7-mcp` or `find-docs` for library documentation
- `ai-sdk` if adding AI features

### For Bug Fixing

- `investigate` for systematic debugging
- `supabase` or `insforge-debug` for backend issues
- `next-devtools` for Next.js runtime errors
- `webapp-testing` or `browse` for QA testing
- `review` for code review before fixes

### For General Analysis

- `audit` for comprehensive interface review
- `critique` for UX/design evaluation
- `codex` for code review and second opinion
- `benchmark` for performance analysis
- `cso` for security audits

## Phase 3: Implementation Strategy

### Feature Implementation Steps

1. Create a TODO list breaking down the feature into sub-tasks
2. Use relevant skills to generate initial implementation
3. Follow best practices from selected documentation sources
4. Implement changes incrementally with proper imports
5. Add appropriate error handling and edge cases
6. Verify implementation with testing tools

### Bug Fixing Steps

1. Use `investigate` skill for root cause analysis
2. Add logging/debugging statements to track state
3. Identify the minimal fix required (prefer upstream fixes)
4. Implement the fix with proper testing
5. Use verification tools (Playwright, unit tests) to confirm
6. Add regression tests if applicable

### General Analysis Steps

1. Use selected analysis skill (audit, critique, etc.)
2. Generate comprehensive report with findings
3. Prioritize issues by severity
4. Provide actionable recommendations
5. Create follow-up tasks if needed

## Phase 4: Verification & Quality Assurance

1. **Run automated tests** if available:
   - Use `webapp-testing` skill for browser testing
   - Use `browse` or Playwright MCP for QA
   - Run unit tests via command line

2. **Check for issues**:
   - Use `get_advisors` from Supabase MCP for security/performance
   - Use `get_logs` for runtime errors
   - Use `nextjs_index` and `nextjs_call` for Next.js diagnostics

3. **Code review**:
   - Use `review` skill for pre-landing review
   - Use `codex` for second opinion
   - Check for LLM trust boundary violations

## Phase 5: Documentation & Communication

1. **Update documentation**:
   - Update CLAUDE.md with architectural decisions
   - Update CHANGELOG if user-facing changes
   - Add inline comments for complex logic

2. **Save to memory**:
   - Use `agentmemory` MCP to save important decisions
   - Save patterns learned for future reference

3. **Summarize completion**:
   - Provide clear summary of what was done
   - List any follow-up actions needed
   - Note any dependencies or assumptions

## Usage

Invoke this workflow when you need comprehensive AI engineering assistance. The workflow will automatically:

- Analyze your task and determine the best approach
- Select the most relevant MCPs and skills dynamically
- Follow a systematic process from analysis to verification
- Ensure quality through multiple verification layers
- Document decisions and save context for future work

This workflow is designed to be your "master AI engineer" - a comprehensive assistant that adapts to any engineering task you throw at it.
