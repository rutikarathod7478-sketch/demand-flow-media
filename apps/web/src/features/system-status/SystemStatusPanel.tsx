'use client';

import type { ReadinessPayload } from '@demandflow/shared';
import Link from 'next/link';
import { useCallback } from 'react';
import { Grid } from '@/components/layout/Grid';
import { Section } from '@/components/layout/Section';
import { Stack } from '@/components/layout/Stack';
import { AnimatedBox } from '@/components/motion/AnimatedBox';
import { Button } from '@/components/ui/Button';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Heading, Text } from '@/components/ui/Typography';
import { useAsyncAction } from '@/hooks/useAsyncStatus';
import { fetchApiPing, fetchApiReadiness } from '@/services/apiClient';
import styles from './SystemStatusPanel.module.css';

interface SystemStatusPanelProps {
  initialReadiness: ReadinessPayload | null;
  initialError: string | null;
}

export function SystemStatusPanel({
  initialReadiness,
  initialError,
}: SystemStatusPanelProps) {
  const readinessAction = useAsyncAction(fetchApiReadiness);
  const pingAction = useAsyncAction(
    useCallback(() => fetchApiPing('demandflow-web-probe'), []),
  );

  const readiness = readinessAction.data ?? initialReadiness;
  const readinessError = readinessAction.error ?? initialError;
  const isHealthy =
    readiness?.status === 'ok' && readiness.checks.database.status === 'ok';

  return (
    <Section aria-label="Technical Environment Status">
      <AnimatedBox preset="fade" duration="normal">
        <Card padding="lg" elevated>
          <CardHeader>
            <Stack gap="2">
              <Heading level={1} size="lg">
                DemandFlow Media — Foundation Environment
              </Heading>
              <Text variant="muted">
                Technical runtime shell active. Final UI design awaits wireframes.
              </Text>
            </Stack>
          </CardHeader>

          <CardBody>
            <Stack gap="6">
              <Grid columns={2} gap="4">
                <Card padding="sm">
                  <Stack gap="1">
                    <Text variant="caption">API &amp; PostgreSQL Readiness</Text>
                    {readiness && isHealthy ? (
                      <Text
                        variant="mono"
                        className={styles.statusOk}
                        data-testid="readiness-status"
                      >
                        OK ({readiness.deployColor}) — DB{' '}
                        {readiness.checks.database.latencyMs}ms
                      </Text>
                    ) : (
                      <Text
                        variant="mono"
                        className={styles.statusError}
                        data-testid="readiness-status"
                      >
                        UNAVAILABLE{readinessError ? `: ${readinessError}` : ''}
                      </Text>
                    )}
                  </Stack>
                </Card>

                <Card padding="sm">
                  <Stack gap="1">
                    <Text variant="caption">Frontend Runtime</Text>
                    <Text
                      variant="mono"
                      className={styles.statusOk}
                      data-testid="frontend-status"
                    >
                      Next.js App Router Active
                    </Text>
                  </Stack>
                </Card>
              </Grid>

              <Stack direction="horizontal" gap="3" align="center" wrap>
                <Button
                  variant="secondary"
                  isLoading={readinessAction.isLoading}
                  onClick={() => void readinessAction.execute()}
                >
                  {readinessAction.isLoading
                    ? 'Checking Readiness...'
                    : 'Re-check Readiness'}
                </Button>

                <Button
                  variant="primary"
                  isLoading={pingAction.isLoading}
                  onClick={() => void pingAction.execute()}
                >
                  {pingAction.isLoading ? 'Pinging API & DB...' : 'Run API + SQL Ping'}
                </Button>

                <Link href="/foundation-demo" className={styles.navLink}>
                  Open Component &amp; Isolation Demo
                </Link>

                <Link href="/presenter-demo" className={styles.navLink}>
                  Open 3D Digital Presenter
                </Link>
              </Stack>

              {pingAction.data ? (
                <pre className={styles.output} data-testid="ping-output">
                  {JSON.stringify(pingAction.data, null, 2)}
                </pre>
              ) : null}

              {pingAction.error ? (
                <pre className={styles.output} data-testid="ping-error">
                  {pingAction.error}
                </pre>
              ) : null}
            </Stack>
          </CardBody>
        </Card>
      </AnimatedBox>
    </Section>
  );
}
