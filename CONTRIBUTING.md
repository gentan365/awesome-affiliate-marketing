# Contributing Guide / 贡献指南

Thank you for helping keep **Awesome Affiliate Marketing** accurate, high-signal, and up to date!

感谢你一起维护《中国品牌出海增长联盟资源大全》，让这份清单保持高信噪比与高时效性！

---

## Inclusion Criteria / 收录标准

1. **Direct Relevance / 主题契合**
   - Must directly serve affiliate marketing, partner programs, creator commerce, Amazon off-site attribution, Google CSS, compliance/fraud prevention, or affiliate diagnostics.
2. **Clean Official URLs Only / 仅限干净官方链接**
   - Link to the official homepage, official docs, or official app store listing.
   - **No** `utm_*`, `ref=`, `aff_id=`, redirect shorteners, or affiliate referral parameters.
3. **Active & Verifiable / 真实可用**
   - Site must load cleanly over HTTPS with active product/network operations.
4. **Neutral, Concise Description / 客观克制的描述**
   - One clear sentence explaining **what it does and who it is for** — no superlatives ("#1 best", "revolutionary") or ad copy.

## Not Accepted / 不予收录

- Affiliate/referral links or URLs containing `utm_*`, `ref=`, `source=` tracking parameters.
- Thin spam directories, scraped blogs, dead websites, or generic marketing tools unrelated to partnerships/affiliate marketing.
- Duplicate entries already listed in `README.md`, `README_CN.md`, or `data/affiliate-networks.csv`.

---

## How to Submit / 如何提交

### Option 1: Open a Pull Request (Recommended / 推荐)

Submit **1 resource per PR** in the most relevant section:

- English (`README.md`):
  ```markdown
  - [Resource Name](https://example.com) — Concise one-sentence description of what problem it solves.
  ```
- Chinese (`README_CN.md`):
  ```markdown
  - [资源名称](https://example.com) — 一句客观中文说明（20–40 字，讲清核心场景与定位）。
  ```

If you are adding an affiliate network, platform, or Shopify plugin, please also add a matching row to `data/affiliate-networks.csv` and `data/affiliate-networks.json`, then run:

```bash
node scripts/validate-data.mjs
```

### Option 2: Open an Issue / 通过 Issue 提交

Not comfortable editing GitHub files? Use the **Submit a Resource** issue template and we will review and add it for you.

---

## Author Disclosure / 作者身份披露

If you are the founder, employee, or representative of the product you are submitting, **that is completely welcome** — just mention your affiliation honestly in the PR/Issue description. Transparent submissions from real builders are reviewed much faster than disguised promotions.

如果你是所提交工具或平台的创始人/团队成员，**非常欢迎提交**——只需在 PR 或 Issue 描述中诚实说明身份即可。坦诚标注比伪装推荐更容易通过审核。
