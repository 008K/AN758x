#!/usr/bin/env python3
# SPDX-License-Identifier: GPL-2.0-only
"""Idempotent post-feeds patcher for XG-040G-MD / XG-040G-MF OpenWrt builds.

Applies community and interoperability fixes to feeds after
`./scripts/feeds update -a && ./scripts/feeds install -a`:
  1. luci-base: expose `fullcone` feature flag when nft_fullcone is loaded/installed.
  2. luci-app-firewall: add FullCone NAT (IPv4) & FullCone NAT6 toggles + zh_Hans PO.
  3. luci-app-upnp: fix nftables counter regex in luci.upnp rule listing.
  4. luci-mod-system: wait for uhttpd offline before sysupgrade reconnect (plus ACL).
  5. packages/utils/ttyd: fix immediate exit under libwebsockets 5.1.0 (openwrt/packages#31418).
  6. packages/lang/rust: build only AArch64;X86 LLVM targets on aarch64 builds (cuts host rustc time ~75%).
"""

from __future__ import annotations

import argparse
import os
import sys
from pathlib import Path


def patch_file(
    path: Path,
    marker: str,
    old: str,
    new: str,
    desc: str,
    strict: bool,
) -> bool:
    if not path.is_file():
        msg = f"[WARN] missing feed file for {desc}: {path}"
        if strict:
            raise FileNotFoundError(msg)
        print(msg)
        return False

    text = path.read_text(encoding="utf-8")
    if marker in text:
        print(f"[SKIP] already patched: {desc} ({path})")
        return False

    count = text.count(old)
    if count != 1:
        msg = f"[FAIL] {desc}: expected 1 anchor match in {path}, found {count}"
        if strict:
            raise RuntimeError(msg)
        print(msg, file=sys.stderr)
        return False

    path.write_text(text.replace(old, new, 1), encoding="utf-8")
    print(f"[OK]   patched: {desc} ({path})")
    return True


def append_po_entries(path: Path, entries: list[tuple[str, str]], desc: str) -> bool:
    if not path.is_file():
        print(f"[WARN] missing PO file for {desc}: {path}")
        return False
    text = path.read_text(encoding="utf-8")
    added = []
    for msgid, msgstr in entries:
        needle = f'msgid "{msgid}"'
        if needle not in text:
            added.append(f'\nmsgid "{msgid}"\nmsgstr "{msgstr}"\n')
    if not added:
        print(f"[SKIP] already patched: {desc} ({path})")
        return False
    if not text.endswith("\n"):
        text += "\n"
    path.write_text(text + "".join(added), encoding="utf-8")
    print(f"[OK]   appended {len(added)} entries: {desc} ({path})")
    return True


def write_file_idempotent(path: Path, content: str, desc: str, strict: bool) -> bool:
    if not path.parent.parent.is_dir():
        msg = f"[WARN] missing package directory for {desc}: {path.parent.parent}"
        if strict:
            raise FileNotFoundError(msg)
        print(msg)
        return False
    path.parent.mkdir(parents=True, exist_ok=True)
    if path.is_file() and path.read_text(encoding="utf-8") == content:
        print(f"[SKIP] already present: {desc} ({path})")
        return False
    path.write_text(content, encoding="utf-8")
    print(f"[OK]   wrote: {desc} ({path})")
    return True


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--root",
        default=".",
        help="OpenWrt source tree root (default: current directory)",
    )
    parser.add_argument(
        "--strict",
        action="store_true",
        help="Fail immediately if any expected feed file or anchor is missing",
    )
    args = parser.parse_args()
    root = Path(args.root).resolve()

    # 1. luci-base: expose fullcone feature flag
    patch_file(
        root / "feeds/luci/modules/luci-base/root/usr/share/rpcd/ucode/luci",
        marker="fullcone:",
        old="offloading: access('/sys/module/xt_FLOWOFFLOAD/refcnt') == true || access('/sys/module/nft_flow_offload/refcnt') == true,",
        new=(
            "offloading: access('/sys/module/xt_FLOWOFFLOAD/refcnt') == true || access('/sys/module/nft_flow_offload/refcnt') == true,\n"
            "\t\t\t\tfullcone:   access('/sys/module/nft_fullcone/refcnt') == true || access('/sys/module/xt_FULLCONENAT/refcnt') == true,"
        ),
        desc="luci-base fullcone feature flag",
        strict=args.strict,
    )

    # 2. luci-app-firewall: FullCone NAT & FullCone NAT6 toggles in zones.js
    zones_js = root / "feeds/luci/applications/luci-app-firewall/htdocs/luci-static/resources/view/firewall/zones.js"
    patch_file(
        zones_js,
        marker="option(form.Flag, 'fullcone'",
        old=(
            "\t\t\to.write = function(section_id, value) {\n"
            "\t\t\t\tuci.set('firewall', section_id, 'flow_offloading', value === '0' ? null : '1');\n"
            "\t\t\t\tuci.set('firewall', section_id, 'flow_offloading_hw', value === '2' ? '1' : null);\n"
            "\t\t\t};\n"
            "\t\t}"
        ),
        new=(
            "\t\t\to.write = function(section_id, value) {\n"
            "\t\t\t\tuci.set('firewall', section_id, 'flow_offloading', value === '0' ? null : '1');\n"
            "\t\t\t\tuci.set('firewall', section_id, 'flow_offloading_hw', value === '2' ? '1' : null);\n"
            "\t\t\t};\n"
            "\t\t}\n"
            "\n"
            "\t\tif (L.hasSystemFeature('fullcone')) {\n"
            "\t\t\tif (!s || s.sectiontype !== 'defaults') {\n"
            "\t\t\t\ts = m.section(form.TypedSection, 'defaults', _('Routing/NAT Offloading'));\n"
            "\t\t\t\ts.anonymous = true;\n"
            "\t\t\t\ts.addremove = false;\n"
            "\t\t\t}\n"
            "\t\t\to = s.option(form.Flag, 'fullcone', _('FullCone NAT'),\n"
            "\t\t\t\t_('Enable RFC 3489 full cone IPv4 NAT on masqueraded zones (UDP P2P / gaming).'));\n"
            "\t\t\to.default = o.disabled;\n"
            "\n"
            "\t\t\to = s.option(form.Flag, 'fullcone6', _('FullCone NAT6'),\n"
            "\t\t\t\t_('Enable full cone IPv6 NAT on NAT6-masqueraded zones (usually unnecessary for native IPv6).'));\n"
            "\t\t\to.default = o.disabled;\n"
            "\t\t}"
        ),
        desc="luci-app-firewall FullCone NAT UI",
        strict=args.strict,
    )

    append_po_entries(
        root / "feeds/luci/applications/luci-app-firewall/po/zh_Hans/firewall.po",
        [
            ("FullCone NAT", "FullCone NAT（全锥形 NAT）"),
            (
                "Enable RFC 3489 full cone IPv4 NAT on masqueraded zones (UDP P2P / gaming).",
                "在启用 IP 动态伪装的区域开启 RFC 3489 全锥形 IPv4 NAT（提升 UDP P2P / 联机游戏连通性）。",
            ),
            ("FullCone NAT6", "FullCone NAT6（IPv6 全锥形 NAT）"),
            (
                "Enable full cone IPv6 NAT on NAT6-masqueraded zones (usually unnecessary for native IPv6).",
                "在启用 NAT6 伪装的区域开启全锥形 IPv6 NAT（原生公网 IPv6 通常无需开启）。",
            ),
        ],
        desc="luci-app-firewall zh_Hans FullCone translations",
    )

    # 3. luci-app-upnp: handle nftables inline counters before `dnat ip to`
    patch_file(
        root / "feeds/luci/applications/luci-app-upnp/root/usr/share/rpcd/ucode/luci.upnp",
        marker="th dport ([0-9]+).* dnat ip to",
        old="th dport ([0-9]+) dnat ip to ([0-9.]+):([0-9]+)",
        new="th dport ([0-9]+).* dnat ip to ([0-9.]+):([0-9]+)",
        desc="luci-app-upnp nftables counter regex",
        strict=args.strict,
    )

    # 4. luci-mod-system: wait until uhttpd goes down before polling reconnect during sysupgrade
    patch_file(
        root / "feeds/luci/modules/luci-mod-system/htdocs/luci-static/resources/view/system/flash.js",
        marker="waitOfflineThenReconnect",
        old=(
            "\t\t/* Currently the sysupgrade rpc call will not return, hence no promise handling */\n"
            "\t\tfs.exec('/sbin/sysupgrade', args);\n"
            "\n"
            "\t\tif (opts['keep'][0].checked)\n"
            "\t\t\tui.awaitReconnect(window.location.host);\n"
            "\t\telse\n"
            "\t\t\tui.awaitReconnect(window.location.host, '192.168.1.1', 'openwrt.lan');"
        ),
        new=(
            "\t\tconst targets = opts['keep'][0].checked\n"
            "\t\t\t? [ window.location.host ]\n"
            "\t\t\t: [ window.location.host, '192.168.1.1', 'openwrt.lan' ];\n"
            "\t\tconst proto = window.location.protocol.replace(/:$/, '') || 'http';\n"
            "\n"
            "\t\t/* Wait until stage2 stops uhttpd before polling for reboot recovery */\n"
            "\t\tconst waitOfflineThenReconnect = function() {\n"
            "\t\t\tconst checkDown = function() {\n"
            "\t\t\t\treturn ui.pingDevice(proto, window.location.host).then(function() {\n"
            "\t\t\t\t\treturn L.resolveDefault(fs.read('/tmp/sysupgrade.err'), '').then(function(err) {\n"
            "\t\t\t\t\t\tif (err && err.trim()) {\n"
            "\t\t\t\t\t\t\tui.hideModal();\n"
            "\t\t\t\t\t\t\tui.addNotification(null, [\n"
            "\t\t\t\t\t\t\t\tE('p', _('The sysupgrade command failed')),\n"
            "\t\t\t\t\t\t\t\tE('pre', {}, [ err ])\n"
            "\t\t\t\t\t\t\t]);\n"
            "\t\t\t\t\t\t\tbtn.firstChild.data = _('Flash image...');\n"
            "\t\t\t\t\t\t\treturn;\n"
            "\t\t\t\t\t\t}\n"
            "\t\t\t\t\t\twindow.setTimeout(checkDown, 1500);\n"
            "\t\t\t\t\t});\n"
            "\t\t\t\t}, function() {\n"
            "\t\t\t\t\tui.awaitReconnect.apply(ui, targets);\n"
            "\t\t\t\t});\n"
            "\t\t\t};\n"
            "\t\t\twindow.setTimeout(checkDown, 1500);\n"
            "\t\t};\n"
            "\n"
            "\t\tfs.exec('/sbin/sysupgrade', args).then(function(res) {\n"
            "\t\t\tif (res && res.code != 0) {\n"
            "\t\t\t\tui.hideModal();\n"
            "\t\t\t\tui.addNotification(null, [\n"
            "\t\t\t\t\tE('p', _('The sysupgrade command failed with code %d').format(res.code)),\n"
            "\t\t\t\t\tres.stderr ? E('pre', {}, [ res.stderr ]) : ''\n"
            "\t\t\t\t]);\n"
            "\t\t\t\tbtn.firstChild.data = _('Flash image...');\n"
            "\t\t\t\treturn;\n"
            "\t\t\t}\n"
            "\t\t\twaitOfflineThenReconnect();\n"
            "\t\t}, function() {\n"
            "\t\t\tui.awaitReconnect.apply(ui, targets);\n"
            "\t\t});"
        ),
        desc="luci-mod-system flash.js wait-offline-before-reconnect",
        strict=args.strict,
    )

    patch_file(
        root / "feeds/luci/modules/luci-mod-system/root/usr/share/rpcd/acl.d/luci-mod-system.json",
        marker='"/tmp/sysupgrade.err"',
        old='"/sbin/sysupgrade --list-backup": [ "exec" ]',
        new=(
            '"/sbin/sysupgrade --list-backup": [ "exec" ],\n'
            '\t\t\t\t"/tmp/sysupgrade.err": [ "read" ]'
        ),
        desc="luci-mod-system ACL for /tmp/sysupgrade.err",
        strict=args.strict,
    )

    # 5. packages/utils/ttyd: fix exit code 0 right after startup with libwebsockets 5.1.0
    #    (openwrt/packages#31418, tsl0922/ttyd#1589, FreeBSD ports dbd34951bdc1)
    lws_mk = root / "feeds/packages/libs/libwebsockets/Makefile"
    ttyd_mk = root / "feeds/packages/utils/ttyd/Makefile"
    if lws_mk.is_file() and ttyd_mk.is_file():
        lws_text = lws_mk.read_text(encoding="utf-8")
        ttyd_text = ttyd_mk.read_text(encoding="utf-8")
        if "PKG_VERSION:=5." in lws_text and "PKG_VERSION:=1.7.7" in ttyd_text:
            ttyd_patch_dir = root / "feeds/packages/utils/ttyd/patches"
            already_fixed = any(
                "uv_run" in p.read_text(encoding="utf-8", errors="ignore")
                for p in ttyd_patch_dir.glob("*.patch")
            ) if ttyd_patch_dir.is_dir() else False
            if already_fixed:
                print("[SKIP] ttyd already contains libuv loop patch for libwebsockets 5.1")
            else:
                ttyd_patch = (
                    "From: FreeBSD Ports <ports@freebsd.org>\n"
                    "Subject: [PATCH] ttyd: run libuv loop directly for libwebsockets 5.1+\n\n"
                    "libwebsockets 5.1 executes only a single loop turn in lws_service()\n"
                    "when driving a foreign libuv loop, causing ttyd to exit immediately\n"
                    "after printing 'Listening on port' (openwrt/packages#31418, tsl0922/ttyd#1589).\n\n"
                    "--- a/src/server.c\n"
                    "+++ b/src/server.c\n"
                    "@@ -608,7 +608,7 @@ int main(int argc, char **argv) {\n"
                    "     uv_signal_start(&signals[i], signal_cb, sig_nums[i]);\n"
                    "   }\n"
                    " \n"
                    "-  lws_service(context, 0);\n"
                    "+  uv_run(server->loop, UV_RUN_DEFAULT);\n"
                    " \n"
                    "   for (int i = 0; i < sig_count; i++) {\n"
                    "     uv_signal_stop(&signals[i]);\n"
                )
                write_file_idempotent(
                    ttyd_patch_dir / "101-run-libuv-loop-directly-for-lws-5.1.patch",
                    ttyd_patch,
                    "ttyd libwebsockets 5.1 libuv loop fix",
                    strict=args.strict,
                )
        else:
            print("[SKIP] ttyd/libwebsockets version combination does not need lws 5.1 patch")
    elif args.strict:
        raise FileNotFoundError("Missing libwebsockets or ttyd Makefile in feeds/packages")

    # 6. packages/lang/rust: skip compiling 13+ unused LLVM backends (AMDGPU, NVPTX,
    #    RISCV, Mips, PowerPC, WebAssembly, etc.) when targeting aarch64.
    patch_file(
        root / "feeds/packages/lang/rust/Makefile",
        marker="llvm.targets=AArch64;X86",
        old="\t--set=llvm.download-ci-llvm=false \\\n",
        new=(
            "\t--set=llvm.download-ci-llvm=false \\\n"
            "\t$(if $(CONFIG_aarch64),'--set=llvm.targets=AArch64;X86' '--set=llvm.experimental-targets=') \\\n"
        ),
        desc="rust/host restrict LLVM targets to AArch64;X86 on aarch64",
        strict=args.strict,
    )

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
