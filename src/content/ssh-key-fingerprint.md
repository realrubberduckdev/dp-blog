---
layout: post
title: Understanding and Verifying an SSH Host Fingerprint on Azure
image: img/ssh-key-fingerprint/banner.png
author: Dushyant
date: 2026-12-13T21:30:39.000Z
tags: ["Azure", "All"]
draft: false
---

<div className="seo-hidden">
Learn how to verify an SSH host key fingerprint for a Linux virtual machine using Azure Run Command before trusting it.
</div>

## Introduction

The first time you connect to an Azure virtual machine over SSH, you may see a prompt like this:

```text
The authenticity of host 'example-host' can't be established.
ED25519 key fingerprint is SHA256:<fingerprint>.
Are you sure you want to continue connecting (yes/no/[fingerprint])?
```

The fingerprint above is a placeholder. This prompt is normal on a first connection: your computer hasn't saved the server's identity before, so SSH asks whether to trust it. But a normal prompt doesn't mean you should accept it without checking.

A fingerprint is a short representation of the server's public host key. Comparing it with a trusted value helps you check that you're connecting to the right server.

---

## Verify the fingerprint in Azure

For a Linux VM, use the Azure portal as a separate way to check the host key:

1. Open your virtual machine in the Azure portal.
2. Select **Operations → Run command → RunShellScript**.
3. If the SSH prompt says **ED25519**, run:

   ```bash
   ssh-keygen -l -E sha256 -f /etc/ssh/ssh_host_ed25519_key.pub
   ```

4. Compare the `SHA256:...` value in the output with the fingerprint shown by SSH. They must match exactly.

The command above checks the ED25519 host key. If the SSH prompt names another algorithm, check the corresponding public host key instead. For example, use `/etc/ssh/ssh_host_rsa_key.pub` for RSA or `/etc/ssh/ssh_host_ecdsa_key.pub` for ECDSA. If the matching key file isn't available, investigate before accepting the connection.

Here's what the command means:

- `ssh-keygen` creates and inspects SSH keys.
- `-l` shows the key's fingerprint.
- `-E sha256` uses SHA256 for the fingerprint.
- `-f` specifies the key file to read.

The `.pub` file is the VM's public host key. It identifies the server and is different from the private key you may use to log in.

This check relies on the Azure portal and the VM being trustworthy; it isn't a guarantee if the VM or your Azure access has been compromised. For details on running scripts through the portal, see [Run Command for Linux VMs](https://learn.microsoft.com/en-us/azure/virtual-machines/linux/run-command).

---

## What happens when you accept?

If you answer `yes`, SSH saves the server's key in your computer's `known_hosts` file. On future connections, SSH checks the server against the saved key.

If the fingerprints don't match, stop and investigate before connecting. Accepting a key saves it; it doesn't independently verify it.
