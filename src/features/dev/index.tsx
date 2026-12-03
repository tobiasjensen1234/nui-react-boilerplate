import { ActionIcon, Button, Divider, Drawer, Stack, Text, Tooltip } from '@mantine/core';
import { Fragment, useState } from 'react';
import LibIcon from '../../components/LibIcon';
import { debugGroups } from './debug';

const Dev: React.FC = () => {
  const [opened, setOpened] = useState(false);

  return (
    <>
      <Tooltip label="Developer drawer" position="bottom">
        <ActionIcon
          onClick={() => setOpened(true)}
          radius="xl"
          variant="filled"
          color="orange"
          sx={{ position: 'absolute', bottom: 0, right: 0, width: 50, height: 50 }}
          size="xl"
          mr={50}
          mb={50}
        >
          <LibIcon icon="wrench" fontSize={24} />
        </ActionIcon>
      </Tooltip>

      <Drawer position="left" onClose={() => setOpened(false)} opened={opened} title="Developer drawer" padding="xl">
        <Stack>
          {debugGroups.length === 0 && (
            <Text size="sm" color="dimmed">
              Ingen tests endnu. Tilføj dem i src/features/dev/debug/index.ts
            </Text>
          )}
          {debugGroups.map((group) => (
            <Fragment key={group.title}>
              <Divider label={group.title} />
              {group.actions.map((action) => (
                <Button
                  key={action.label}
                  fullWidth
                  onClick={() => {
                    action.run();
                    setOpened(false);
                  }}
                >
                  {action.label}
                </Button>
              ))}
            </Fragment>
          ))}
        </Stack>
      </Drawer>
    </>
  );
};

export default Dev;
