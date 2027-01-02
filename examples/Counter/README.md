# Run a SwiftUI counter from Linux, macOS or Windows with WSL

An iOS 17 SwiftUI app starts at **Count: 0**. Tap **Add one** and the label changes
to **Count: 1**. The UI test checks both states. You need Git and the
[macbox CLI](https://api.macbox.ai/guide/). XcodeGen runs on the remote Mac.

## Check the upload locally

Run these commands in an empty directory. Use WSL on Windows.
Copying the example outside the checkout keeps the rest of the repository out
of the upload.

```sh
git clone --depth 1 https://github.com/opslane/macbox-agent.git
workdir=$(mktemp -d) || exit 1
cp -R macbox-agent/examples/Counter "$workdir/Counter" || exit 1
cd "$workdir/Counter" || exit 1
macbox build --dry-run
```

Check that the list includes the Swift files and `project.yml`. The dry run
doesn't start a remote job. The following steps upload the project and use
[Mac minutes](https://macbox.ai/#pricing). Check `macbox status` after login. Finish any
existing live session before starting this one.

## Run a UI test and inspect the result

```sh
macbox login
```

Check the login code in your browser. In a noninteractive terminal, run
`macbox login` again after approval. Then run the test.

```sh
macbox test --scheme Counter --only-testing CounterUITests/CounterUITests/testIncrement
```

Expect a PASS for `testIncrement`.
The test runs on a fresh simulator. To reproduce a failure, launch a separate
interactive session and repeat the tap.

```sh
macbox run --scheme Counter
macbox ui describe
macbox ui tap --id increment
macbox ui describe
macbox ui screen "$workdir/after.png"
macbox stop
```

Expect the second description and the screenshot to show **Count: 1**.
Keep the live link private. If you interrupt the check, run `macbox stop`
from the same project folder. If a tap fails, use `macbox ui describe`
to check the identifier and wait for the app to finish launching.

## Try the same check with a coding agent

[Connect a local MCP client](https://macbox.ai/docs/mcp/#connect-a-client)
in the copied Counter folder, then ask it to do the following.

> Run the Counter UI test. Start a live simulator, verify the initial count,
> tap Add one once, check that the count is 1, save a screenshot and stop the
> session. Tell me which checks passed and show me any failure.
