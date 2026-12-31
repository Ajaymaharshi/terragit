import type {CSSProperties} from 'react';
import {
  VStack,
  HStack,
  Layout,
  LayoutContent,
  LayoutHeader,
  LayoutFooter,
} from '@astryxdesign/core/Layout';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Grid} from '@astryxdesign/core/Grid';
import {Divider} from '@astryxdesign/core/Divider';
import {CodeBlock} from '@astryxdesign/core/CodeBlock';
import {Code} from '@astryxdesign/core/Code';
import {Link} from '@astryxdesign/core/Link';
import {Table} from '@astryxdesign/core/Table';
import {TopNav, TopNavHeading} from '@astryxdesign/core/TopNav';
import {rtlStyles} from '@astryxdesign/core/utils';
import {ArrowRightIcon} from '@heroicons/react/20/solid';
import {
  REPO_URL,
  asset,
  features,
  installSteps,
  terminalExample,
  commands,
  parts,
  questions,
  type Feature,
  type Command,
} from '../site';

const PAGE_WIDTH = 1100;
const MEASURE = 640;

const heroImage: CSSProperties = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
};
const heroFrame: CSSProperties = {
  maxWidth: PAGE_WIDTH,
  marginInline: 'auto',
  borderRadius: 'var(--radius-container)',
  border: 'var(--border-width) solid var(--color-border)',
  boxShadow: 'var(--shadow-med)',
  overflow: 'hidden',
};
const screenshot: CSSProperties = {
  display: 'block',
  width: '100%',
  height: 'auto',
  borderRadius: 'var(--radius-container)',
  border: 'var(--border-width) solid var(--color-border)',
};
const logo: CSSProperties = {width: 28, height: 28};

const commandColumns = [
  {
    key: 'name',
    header: 'Command',
    renderCell: (row: Command) => <Code>{row.name}</Code>,
  },
  {key: 'dialog', header: 'TortoiseGit dialog'},
  {key: 'notes', header: 'Notes'},
];

function SectionIntro({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <VStack gap={2} maxWidth={MEASURE}>
      <Heading level={2} id={id}>
        {title}
      </Heading>
      {children && (
        <Text type="large" weight="normal" color="secondary" textWrap="pretty">
          {children}
        </Text>
      )}
    </VStack>
  );
}

function FeatureRow({feature}: {feature: Feature}) {
  return (
    <VStack gap={4}>
      <VStack gap={2} maxWidth={MEASURE}>
        <Heading level={3} id={feature.id}>
          {feature.title}
        </Heading>
        {feature.body.map(paragraph => (
          <Text key={paragraph} as="p" color="secondary" textWrap="pretty">
            {paragraph}
          </Text>
        ))}
      </VStack>
      <VStack maxWidth={feature.width}>
        <img
          style={screenshot}
          src={asset(feature.image)}
          alt={feature.alt}
          width={feature.width}
          height={feature.height}
          loading="lazy"
          decoding="async"
        />
      </VStack>
    </VStack>
  );
}

export default function Home() {
  return (
    <Layout
      height="auto"
      contentWidth={PAGE_WIDTH}
      header={
        <LayoutHeader hasDivider>
          <TopNav
            heading={
              <TopNavHeading
                logo={<img src={asset('icon.png')} alt="" style={logo} />}
                heading="TerrapinGit"
                headingHref="#top"
              />
            }
            endContent={
              <Button label="GitHub" variant="secondary" size="sm" href={REPO_URL} />
            }
          />
        </LayoutHeader>
      }
      content={
        <LayoutContent role="main" padding={6} isScrollable={false}>
          <VStack gap={10}>
            {/* Hero */}
            <VStack gap={10} paddingBlockStart={8}>
              <VStack gap={6} hAlign="center">
                <VStack gap={3} hAlign="center" maxWidth={720}>
                  <Heading
                    level={1}
                    id="top"
                    type="display-2"
                    justify="center"
                    textWrap="balance">
                    TortoiseGit, on your Mac
                  </Heading>
                  <Text
                    type="large"
                    weight="normal"
                    color="secondary"
                    justify="center"
                    textWrap="balance">
                    TerrapinGit is a Git client for macOS with the Commit, Log
                    and Diff dialogs you know from Windows, plus overlay icons
                    and a right-click menu in Finder. Written in Rust and Swift
                    for Apple Silicon.
                  </Text>
                </VStack>
                <HStack gap={3}>
                  <Button
                    label="View on GitHub"
                    variant="primary"
                    href={REPO_URL}
                    endContent={
                      <Icon
                        icon={ArrowRightIcon}
                        size="sm"
                        color="inherit"
                        xstyle={rtlStyles.mirror}
                      />
                    }
                  />
                  <Button label="Install" variant="secondary" href="#install" />
                </HStack>
                <Text type="supporting" color="secondary">
                  macOS 11 or later · Apple Silicon · builds from source
                </Text>
              </VStack>
              <VStack>
                <AspectRatio ratio={1100 / 780} style={heroFrame}>
                  <img
                    style={heroImage}
                    src={asset('screenshots/log.png')}
                    alt="Show log window with a commit graph, coloured branch and tag labels, commit details and the changed files"
                    width={1100}
                    height={780}
                    fetchPriority="high"
                  />
                </AspectRatio>
              </VStack>
            </VStack>

            <Divider />

            {/* Dialogs */}
            <VStack gap={8}>
              <SectionIntro id="dialogs" title="Dialogs">
                Layouts, field names and shortcuts follow TortoiseGit, so its
                manual applies, and the Help buttons open it.
              </SectionIntro>
              {features.map((feature, i) => (
                <VStack key={feature.id} gap={8}>
                  {i > 0 && <Divider />}
                  <FeatureRow feature={feature} />
                </VStack>
              ))}
            </VStack>

            <Divider />

            {/* Install */}
            <VStack gap={6}>
              <SectionIntro id="install" title="Install">
                There is no signed download yet. The build script in the
                repository compiles, signs and installs the app.
              </SectionIntro>
              <VStack gap={6} maxWidth={720}>
                {installSteps.map((step, i) => (
                  <VStack key={step.title} gap={2}>
                    <Heading level={3}>{`${i + 1}. ${step.title}`}</Heading>
                    <Text as="p" color="secondary" textWrap="pretty">
                      {step.note}
                    </Text>
                    <CodeBlock
                      code={step.code}
                      language="bash"
                      hasLanguageLabel={false}
                      width="100%"
                    />
                  </VStack>
                ))}
              </VStack>
              <Text as="p" color="secondary">
                Signing with a Developer ID certificate, Intel builds and a
                Rust-only build are covered in the{' '}
                <Link href={`${REPO_URL}#build-and-install`}>README</Link>.
              </Text>
            </VStack>

            <Divider />

            {/* Terminal + command reference */}
            <VStack gap={6}>
              <SectionIntro id="commands" title="Commands">
                Every dialog opens from Finder, the launcher or the terminal.
                The <Code size="inherit">terrapingit</Code> command accepts its
                own syntax and that of <Code size="inherit">TortoiseGitProc.exe</Code>.
              </SectionIntro>
              <VStack maxWidth={720}>
                <CodeBlock
                  code={terminalExample}
                  language="bash"
                  title="Terminal"
                  hasLanguageLabel={false}
                  width="100%"
                />
              </VStack>
              <Table
                data={commands}
                columns={commandColumns}
                idKey="name"
                density="compact"
              />
              <Text as="p" color="secondary">
                Run <Code>terrapingit help</Code> for the full list, including
                add, revert, rename, ignore, clean up and submodule update.
              </Text>
            </VStack>

            <Divider />

            {/* Architecture */}
            <VStack gap={6}>
              <SectionIntro id="architecture" title="Architecture">
                One app bundle with three parts.
              </SectionIntro>
              <Grid columns={{minWidth: 280, max: 3}} gap={6}>
                {parts.map(part => (
                  <VStack key={part.title} gap={2}>
                    <Heading level={3}>{part.title}</Heading>
                    <Text as="p" color="secondary" textWrap="pretty">
                      {part.body}
                    </Text>
                  </VStack>
                ))}
              </Grid>
            </VStack>

            <Divider />

            {/* Questions */}
            <VStack gap={6}>
              <SectionIntro id="questions" title="Questions" />
              {questions.map(question => (
                <VStack key={question.title} gap={2} maxWidth={MEASURE}>
                  <Heading level={3}>{question.title}</Heading>
                  <Text as="p" color="secondary" textWrap="pretty">
                    {question.body}
                  </Text>
                </VStack>
              ))}
            </VStack>
          </VStack>
        </LayoutContent>
      }
      footer={
        <LayoutFooter hasDivider padding={6}>
          <HStack gap={4} hAlign="between" wrap="wrap">
            <Text type="supporting" color="secondary">
              TerrapinGit is an independent project, not affiliated with the
              TortoiseGit team.
            </Text>
            <HStack gap={4}>
              <Link href={REPO_URL} type="supporting">
                Source
              </Link>
              <Link href={`${REPO_URL}/issues`} type="supporting">
                Issues
              </Link>
              <Link
                href="https://tortoisegit.org/docs/tortoisegit/"
                type="supporting"
                isExternalLink>
                TortoiseGit manual
              </Link>
            </HStack>
          </HStack>
        </LayoutFooter>
      }
    />
  );
}
