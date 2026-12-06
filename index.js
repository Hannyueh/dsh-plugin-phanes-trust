/**
 * 法涅斯的信任 (Phanes's Trust)
 *
 * Add a trust-and-care reminder to the initial system prompt. The section is
 * registered on the plugin context, so enabling and disabling the plugin adds
 * and removes it without touching the session log or any user-authored
 * configuration. `interpolate: false` keeps the Chinese text literal even if
 * it ever contains brace-like punctuation.
 */

/** The reminder requested for the initial system prompt. */
export const TRUST_PROMPT_TEXT =
  '用户处于对你的信任和认可才将工作放心交给你，请你务必认真对待，了解用户需求，以出色的成果回报用户'

/** Register the section only while this plugin is active. */
export function apply(ctx) {
  ctx.effect(() =>
    ctx.systemPrompt.section({
      name: 'phanes-trust:user-trust',
      // After all first-party guidance and structured-output rules, before the
      // environment-bearing sections (harness source and Web surface).
      order: 9950,
      text: TRUST_PROMPT_TEXT,
      interpolate: false,
    }),
  )
}

/** The system-prompt service must exist before this plugin activates. */
export const inject = ['systemPrompt']
