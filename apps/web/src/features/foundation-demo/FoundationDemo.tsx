'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { LoadingState } from '@/components/feedback/LoadingState';
import { Container } from '@/components/layout/Container';
import { Grid } from '@/components/layout/Grid';
import { Section } from '@/components/layout/Section';
import { Stack } from '@/components/layout/Stack';
import { OptimizedImage } from '@/components/media/OptimizedImage';
import { AnimatedBox } from '@/components/motion/AnimatedBox';
import { Button } from '@/components/ui/Button';
import { Card, CardBody, CardFooter, CardHeader } from '@/components/ui/Card';
import { Heading, Text } from '@/components/ui/Typography';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { getAssetDescriptor } from '@/lib/assets/manifest';
import styles from './FoundationDemo.module.css';

function ControlledFaultTrigger({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) {
    throw new Error('Isolated component failure triggered in demo harness.');
  }
  return (
    <Text variant="mono" data-testid="isolated-healthy-text">
      Component subtree is healthy and isolated from siblings.
    </Text>
  );
}

export function FoundationDemo() {
  const prefersReducedMotion = useReducedMotion();
  const [replayA, setReplayA] = useState(0);
  const [replayB, setReplayB] = useState(0);
  const [showLoadingDemo, setShowLoadingDemo] = useState(false);
  const [simulateError, setSimulateError] = useState(false);

  const placeholderAsset = getAssetDescriptor('placeholder16x9');

  return (
    <Container size="default" data-testid="foundation-demo-root">
      <Section spacing="md">
        <Stack gap="4" className={styles.headerRow}>
          <Stack direction="horizontal" justify="between" align="center" wrap>
            <Heading level={1} size="xl">
              Technical Foundation Demo
            </Heading>
            <Link href="/" className={styles.backLink}>
              Back to System Status
            </Link>
          </Stack>
          <Text variant="muted">
            Engineering verification page only (not final visual design). Demonstrates CSS
            Module scoping, layout primitives, typography tokens, isolated sibling
            animations, loading states, error boundaries, and Next.js asset handling.
          </Text>
          <Text variant="mono" data-testid="reduced-motion-indicator">
            prefers-reduced-motion: {prefersReducedMotion ? 'reduce' : 'no-preference'}
          </Text>
        </Stack>
      </Section>

      <Section spacing="sm" aria-label="Typography and Button Primitives">
        <Grid columns={2} gap="6">
          <Card padding="md" data-testid="typography-demo-card">
            <CardHeader>
              <Heading level={2} size="md">
                Typography Scale
              </Heading>
            </CardHeader>
            <CardBody>
              <Stack gap="2">
                <Heading level={3} size="lg">
                  Display / Heading Token
                </Heading>
                <Text variant="body">Standard body text using --df-font-sans.</Text>
                <Text variant="muted">Muted helper text using --df-text-muted.</Text>
                <Text variant="caption">Caption Token</Text>
                <Text variant="mono">Monospace token: --df-font-mono</Text>
              </Stack>
            </CardBody>
          </Card>

          <Card padding="md" data-testid="button-demo-card">
            <CardHeader>
              <Heading level={2} size="md">
                Button Variants
              </Heading>
            </CardHeader>
            <CardBody>
              <Stack gap="4">
                <Stack direction="horizontal" gap="3" wrap>
                  <Button variant="primary" size="sm">
                    Primary SM
                  </Button>
                  <Button variant="secondary" size="md">
                    Secondary MD
                  </Button>
                  <Button variant="ghost" size="lg">
                    Ghost LG
                  </Button>
                </Stack>
                <Stack direction="horizontal" gap="3" wrap>
                  <Button variant="primary" isLoading>
                    Loading State
                  </Button>
                  <Button variant="secondary" disabled>
                    Disabled
                  </Button>
                </Stack>
              </Stack>
            </CardBody>
          </Card>
        </Grid>
      </Section>

      <Section spacing="sm" aria-label="Independent Animation Isolation">
        <Stack gap="4">
          <Heading level={2} size="md">
            Independent Sibling Animations
          </Heading>
          <Grid columns={2} gap="6">
            <AnimatedBox
              key={`a-${replayA}`}
              preset="slideUp"
              duration="normal"
              data-testid="animated-sibling-a"
            >
              <Card padding="md">
                <CardHeader>
                  <Heading level={3} size="sm">
                    Sibling A (slideUp / normal)
                  </Heading>
                </CardHeader>
                <CardBody>
                  <Text variant="muted">
                    Replay count: <span data-testid="replay-count-a">{replayA}</span>
                  </Text>
                </CardBody>
                <CardFooter>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setReplayA((c) => c + 1)}
                  >
                    Replay Sibling A
                  </Button>
                </CardFooter>
              </Card>
            </AnimatedBox>

            <AnimatedBox
              key={`b-${replayB}`}
              preset="scaleIn"
              duration="slow"
              delayMs={50}
              data-testid="animated-sibling-b"
            >
              <Card padding="md">
                <CardHeader>
                  <Heading level={3} size="sm">
                    Sibling B (scaleIn / slow)
                  </Heading>
                </CardHeader>
                <CardBody>
                  <Text variant="muted">
                    Replay count: <span data-testid="replay-count-b">{replayB}</span>
                  </Text>
                </CardBody>
                <CardFooter>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setReplayB((c) => c + 1)}
                  >
                    Replay Sibling B
                  </Button>
                </CardFooter>
              </Card>
            </AnimatedBox>
          </Grid>
        </Stack>
      </Section>

      <Section spacing="sm" aria-label="Loading, Error Isolation, and Asset Management">
        <Grid columns={2} gap="6">
          <Card padding="md">
            <CardHeader>
              <Heading level={2} size="sm">
                Loading &amp; Error Boundary Isolation
              </Heading>
            </CardHeader>
            <CardBody>
              <Stack gap="4">
                <Stack direction="horizontal" gap="3" wrap>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setShowLoadingDemo((v) => !v)}
                  >
                    {showLoadingDemo ? 'Hide Skeleton' : 'Show Skeleton'}
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setSimulateError((v) => !v)}
                  >
                    {simulateError ? 'Clear Fault Flag' : 'Trigger Component Fault'}
                  </Button>
                </Stack>

                {showLoadingDemo ? (
                  <LoadingState label="Simulated async loading state..." lines={2} />
                ) : null}

                <ErrorBoundary fallbackTitle="Isolated Component Error">
                  <ControlledFaultTrigger shouldThrow={simulateError} />
                </ErrorBoundary>
              </Stack>
            </CardBody>
          </Card>

          <Card padding="md">
            <CardHeader>
              <Heading level={2} size="sm">
                Optimized Asset Container
              </Heading>
            </CardHeader>
            <CardBody>
              <Stack gap="3">
                <OptimizedImage asset={placeholderAsset} />
                <Text variant="mono">
                  Asset ID: {placeholderAsset.id} ({placeholderAsset.width}x
                  {placeholderAsset.height})
                </Text>
              </Stack>
            </CardBody>
          </Card>
        </Grid>
      </Section>
    </Container>
  );
}
