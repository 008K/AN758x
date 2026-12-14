<div align="center">

<img src="package/luci-theme-openonu/htdocs/luci-static/openonu/logo_1024.png" width="88" height="88" alt="OpenONU Logo" />

# OpenONU · AN758x

**面向 Airoha AN7581 与 AN7583 平台的新一代 OpenWrt 光猫（ONU）整合固件**

[English](README.md) | **简体中文**

[![Kernel](https://img.shields.io/badge/Kernel-Linux%207.4--rc6%20%2F%206.18.66%20LTS-394eff?style=flat-square&logo=linux&logoColor=white)](configs/kernel-7.4.config)
[![Platform](https://img.shields.io/badge/SoC-Airoha%20AN7581%20%26%20AN7583-1f2da0?style=flat-square)](target/linux/airoha)
[![Targets](https://img.shields.io/badge/Targets-16%20UBI%20Profiles-007f39?style=flat-square)](.github/workflows/build-firmware.yml)
[![Release](https://img.shields.io/github/v/release/OpenONU/AN758x?style=flat-square&color=394eff)](https://github.com/OpenONU/AN758x/releases)
[![License](https://img.shields.io/badge/License-GPL--2.0-404042?style=flat-square)](LICENSE)

</div>

---

**OpenONU** 基于主线 OpenWrt（双内核架构：**Linux `7.4-rc6` 前沿版** + **Linux `6.18.66` LTS 稳定版**，衍生自 `OpenWRT-fanboy/OpenW1700k`），完整整合 `pbs05/ponwrt` PON 协议栈、主线与社区最新 **Airoha AN7581（四核）/ AN7583（双核）** 全系 16 款光猫硬件支持、PonWrt 关键漏洞与稳定性修复、**安全 1.4 GHz CPU `turbo-mode` 超频**（默认 `boost=0` 保持 1.2 GHz）、**FullCone NAT**、**DAE v2.1.3** eBPF 高性能流量路由与分流引擎、**满速 USB 3.0 UASP + Samba 4 轻 NAS**、**WireGuard & Tailscale** 异地组网，以及全新定制的 **OpenONU** 毛玻璃弹出式选项卡 LuCI 主题，支持通过 GitHub Actions 一键并行编译并自动发布全系 UBI `.itb` 固件。
<img width="1320" height="879" alt="Screenshot 2026-12-14 113944" src="https://github.com/user-attachments/assets/5314faad-570b-4e53-a41e-14320567e501" />
<img width="1314" height="878" alt="Screenshot 2026-12-14 114006" src="https://github.com/user-attachments/assets/8c9434b7-ef4d-4d34-a177-15c3b94b02fb" />
> [!CAUTION]
> **刷机前务必备份原机 `bosa`（光模块校准参数）、`ri`（SN/MAC 身份信息）、`factory` 或 `reservearea` 分区/卷！**
> 丢失光模块校准数据将导致光口无法正常发光或无法在 OLT 注册上线。
> **严禁跨芯片/跨机型混刷固件或 U-Boot**：`AN7581`（四核）与 `AN7583`（双核）底层完全不同，切勿混刷。

---

## 1. 支持机型与产物矩阵

云端 GitHub Actions 默认编译 **Linux `7.4-rc6`** 内核的全系 UBI FIT 固件（`openonu-*-squashfs-sysupgrade.itb` 与 `openonu-*-initramfs-recovery.itb`，跳过 U-Boot 编译），并启用 `CONFIG_TARGET_PER_DEVICE_ROOTFS=y` 为每款机型生成互不污染的独立 rootfs。

### 1.1 Airoha AN7581 平台（`airoha/an7581` · 4× Cortex-A53 · NEON AES · 最高 1.4 GHz Turbo）

| 品牌 | 机型 | 编译 Profile | 无线 Wi-Fi | 硬件规格与刷机说明 |
| :--- | :--- | :--- | :---: | :--- |
| **Nokia** | XG-040G-MD (UBI) | `nokia_xg-040g-md-ubi` | — | **未改机 MD 首选**：1×2.5G (`lan1`, EN8811H) + 3×1G + **满血 USB 3.0** + EN7572 PON |
| **Nokia** | XG-040G-MD (USB-SFP) | `nokia_xg-040g-md-ubi-usb-sfp` | — | 将 USB 3.0 SerDes 复用为第二路 2.5G `lan5`（USB 降为 2.0，仅限硬件改机版） |
| **Nokia** | XG-040G-TF (UBI) | `nokia_xg-040g-tf-ubi` | — | 1×2.5G + 3×1G + 满血 USB 3.0 + EN7572 PON |
| **Gemtek** | XG2010G | `gemtek_xg2010g` | — | 2×10G (RTL8261N) + 1×2.5G (EN8811H) + 1×1G + EN7572 PON |
| **FiberHome** | HG5382A | `fiberhome_hg5382a` | — | 平行 NAND + MaxLinear GPY211 2.5G + `paged-bosa` 光模块驱动 |
| **FiberHome** | HG5585F (电信 CT / 联通 CU) | `fiberhome_hg5585f-ct` / `-cu` | MT7916 | 平行 NAND + 2.5G + **满血 USB 3.0** + `paged-bosa` |
| **FiberHome** | HG5585F (USB-SFP) | `fiberhome_hg5585f-ct-usb-sfp` / `-cu-usb-sfp` | MT7916 | 将 USB 3.0 SerDes 通道复用为 2.5G `lan5` |
| **FiberHome** | AN4475-G2 | `fiberhome_an4475-g2` | — | 2 MiB `factory` UBI 卷 + PCA953x 灯控 + Realtek/Motorcomm PHY + USB 3.0 |
| **ZNXT** | ZN504XG-D | `znxt_zn504xg-d` | — | 1×2.5G (EN8811H) + 3×1G + EN7572 PON |
| **ZNXT** | ZN515XG-D | `znxt_zn515xg-d` | MT7916 | 1×2.5G (EN8811H) + USB 3.0 + 内置 MT7916 校准 EEPROM + EN7572 PON |
| **UnionMan** | UNG00A | `unionman_ung00a` | — | 1×2.5G (EN8811H) + 3×1G + EN7572 PON |
| **H3C** | HM2004-DU | `h3c_hm2004-du` | MT7916 | FTTR 主网关 + 1×2.5G (EN8811H) + USB 3.0 + 1 MiB `factory` 布局 |

### 1.2 Airoha AN7583 平台（`airoha/an7583` · 2× Cortex-A53 · ARMv8 CE 硬件加密 · 最高 1.4 GHz Turbo）

| 品牌 | 机型 | 编译 Profile | 无线 Wi-Fi | 硬件规格与刷机说明 |
| :--- | :--- | :--- | :---: | :--- |
| **Nokia** | XG-040G-MF (UBI) | `nokia_xg-040g-mf-ubi` | — | 1×2.5G (`lan1`, EN8811H) + 3×1G (`lan2..4`) + **满血 USB 3.0** + EN7572 PON |
| **FiberHome** | HG5580A / HG5380A (UBI) | `fiberhome_hg5580a-ubi` | — | **HG5580A 与 HG5380A 双机通刷 UBI 镜像**（1×2.5G YT8821 + 3×1G + `paged-bosa`/EN7572） |

### 1.3 重要刷机选型与上游风险提示
- **`-usb-sfp` 版本选型警告**：在 AN7581 硬件上，USB 3.0 高速通道与一路 HSGMII 2.5G 共享同一条 SerDes 通道。`-usb-sfp` 变体会通过 `mediatek,u3p-dis-msk = <0x1>` 禁用 USB 3.0 并将其切给 `lan5`。**未做 USB 转 SFP 硬件改机的机器、或需要使用 USB 3.0 移动硬盘跑 Samba 4 的用户，请务必刷标准 `-ubi` 版本**。
- **双内核说明（`7.4-rc6` 与 `6.18.66` LTS）**：源码树同时维护 `6.18.66` LTS 与 `7.4-rc6` 两套全量 `--fuzz=0` 补丁。云端 Releases 默认提供 `7.4-rc6` 尝鲜固件；如需编译 `6.18.66` LTS 或带 Web 恢复界面的独立 U-Boot（`192.168.0.1` + 1.4 GHz BL31），可按第 4 节说明构建。
- **AN7583 XG-PON 队列自愈**：针对上游 `pbs05/openwrt-pon-drivers#19` 报告的部分中国联通 XG-PON 环境下偶发 QDMA TX 队列卡死问题，固件已默认内置 `xgpon_rx_overrun_recovery` 与 `xgpon_stock_bwmap=-1`（AN7583 自动启用）。

---

## 2. 核心架构与补丁清单

### 2.1 PON 驱动与用户态协议栈（`package/pon/`）
- **全套组件整合**：整合 `pbs05/openwrt-pon-drivers` 与 `pbs05/openwrt-pon-userspace`（`airoha-pon-frontends` 含 `en7572` 与 `paged-bosa` GN28L95/UX3363 驱动、`airoha-xpon`、`airoha-ponctl`、`airoha-pon-daemons`、`airoha-pon-debug`、`luci-app-pon`、`luci-app-iptv`）。
- **激光安全修复**（`openwrt-pon-drivers` PR #7 + PR #5）：修复 10G-EPON 下 A0 被擦除但 A2 已校准时的 107 mA 激光器过驱风险；A0/A2 均擦除时交由 MD32 自管默认参数。
- **XGS-PON 注册与带宽图**（PR #14 + PR #18）：支持 9.95328 Gb/s 突发配置、广播 ONU-ID `0x3fe`、EqD 4× 缩放与溢出保护；`xgpon_stock_bwmap` 默认 `-1`（AN7583 自动启用，AN7581 继承，可手动设为 `0`/`1`）。
- **断流自愈**：EN7572 冷启动 `SYS_TX_READY` 防抖 + EPON LLID 卡死自动重开；XG-PON O5 持续 `RX MBI FIFO overrun` (`0x180`) 自动复位恢复（`xgpon_rx_overrun_recovery` 开关，60s 冷却）。
- **多厂商 OLT 深度兼容**：
  - 保留 OLT 下发的全部 CTC VLAN 实例（`BTreeMap`，上限 32）。
  - **华为 OLT**：支持私有能力 ME（`0xfff9`、`0xffb1`）、`ANI-G (263)` 实例 `1`，以及华为 CTC 兼容选项（`huawei_compat`、54 字节身份块、`force_service_ready`、传统 leaf/action 返回 `SET_OK`）。
  - **中国联通 ALCL（诺基亚/阿朗）XG-PON OLT**：支持 `OLT-G 0`、`ANI-G 0x8001`（含 SR 指示）、`VEIP 0xff01`、可选 `veip_entity_id`（如 `0x0701`）、`Circuit Pack 0xffff`、`omcc_version = '0xb2'`。
  - 24 字节 LOID 左右填充方向配置 + 线缆十六进制视图 + `pon-reopen`；IPTV 组播桥端口自动设置 `learning=0`、`isolate=1` 修复 1302 报错；LuCI 概览页光模块状态卡片；在线切换 PON 线路模式重启保护 + `airoha-pond` 重载触发 `pon0` 重连。
- **安全加固与防砖保护**：
  - `airoha-xpon-control.c` / `airoha-xpon-ploam.c`：错误路径 `memzero_explicit()` 清零 OMCI MSK / PLOAM 密钥缓冲。
  - `airoha-pon-data` / `pon-board-identity`：拒绝符号链接 `/tmp/pon-board-data.bin`，备份文件以 `umask 077` / `0600` 写入；`identity-image.c` 增加 16 MiB `MAX_IDENTITY_IMAGE_SIZE` 上限校验；`airoha-pon-debug` 移除 `sh -c` 命令拼接并对 `ubus` 接口做白名单校验。
  - **Sysupgrade 防砖修复**（`ponwrt` Issue #59）：修复 `an7581` / `an7583` `platform.sh` 中 `airoha_require_ubi_layout()` 未判断 `nand_find_volume` 空输出与 `fip/data_bytes` 可读性的缺陷。
  - **MAC 冲突修复**：分配独立 `ri` 偏移（`gdm2/pon0=0`、`gdm1/DSA=1`、`gdm4/lan1=2`、`lan5=3`）并支持多 GDM 共享备用 MAC 基址（`933`）。

### 2.2 双内核与主线社区硬件补丁（Linux `7.4-rc6` + Linux `6.18.66` LTS）
- **安全 1.4 GHz CPU `turbo-mode` 超频（AN7581 & AN7583）**：
  - 完整保留原厂 `smcc_opp0..14` = `500..1200 MHz` 1:1 映射（规避原 W1700K 将 1200 MHz 偏移降频至 1000 MHz 的缺陷），在 DTS 末尾追加 `smcc_opp15..18` = `1250 / 1300 / 1350 / 1400 MHz`（标记 `turbo-mode`），默认启用 `performance` 调频策略。
  - 配套 U-Boot TF-A BL31 补丁（`uboot-patches/002-tf-a-cpufreq-turbo-1400mhz.patch`）：追加 `PCW 0x19..0x1C`（`posdiv=0`），增加上界检查并暴露 `AVS_OP_GET_MAX_OPP (0xddddddd3)` 返回最大合法 OPP 索引 `18`。
  - 内核 `airoha-cpu-pmdomain`（`607-05`）：启动时探测 `AVS_OP_GET_MAX_OPP`；若运行在未打补丁的旧版 BL31 上自动钳位至 `14`（`1.2 GHz`），拒绝 `state >= 15` 并返回 `-EOPNOTSUPP` 防止死机。
- **平行 NAND 与 SPI-NAND 闪存扩展**：
  - 完整移植 Airoha EN7581 平行 NAND 控制器与 MediaTek ECC 驱动（`140`、`141` 及 `pnand`/`pnand_ecc` 节点），支持烽火 HG5382A / HG5585F / AN4475-G2 等机型。
  - SPI-NAND BMT 坏块管理与扩展闪存支持：Foresee `F35SQB002G`、XTX `XT26G01C`/`XT26G02C`、ESMT `F50L2G41XA`、Winbond `W25N04LV`、FMSH `FM25G02B`。
- **Airoha 以太网 / PPE / PCS 与运行时调优**：
  - 原生 L2 网桥与 L3 路由硬件流表卸载、`930` L2B 布局修复、`931` WAN IPv6 PPPoE 卸载、`932` 网桥 FDB 端口卸载、`939/950` TX retry 与丢包统计、`941` NPU 固件缓存信息与 IPv6 SMAC、`946` 显式 PSE 读选择、`947` LAN/WAN SRAM 拥塞阈值初始化（修复 2.5G→1G 突发丢包）、`948/949` PCS 错误传播与外部 PHY HSGMII RX 失锁恢复、`951/960` 网桥快路径保留 TTL/Hop Limit、`952/953` IPv6 SMAC / UPDMEM 与双 PPE MTU 同步、`961` 跨入接口 L2 冲突保护、`924` NPU 一致性邮箱 DMA、`980` 默认关闭 fraglist GRO。
  - 运行时调优：`pon0` 自动关闭 GRO（防 IPv6 PPPoE 卡顿）、有线 QDMA/xPON 与无线 MT7916 中断多核分散绑定、`procd` 看门狗默认周期钳位至 AN7581 28s 上限、8 MiB 套接字缓冲、TCP BBR + CAKE SQM、`ubi.fm_autoconvert=1` 快速挂载、`sysupgrade.conf` 自动保留关键配置。

### 2.3 OpenONU 定制毛玻璃主题（`luci-theme-openonu`）
- **开箱默认启用**：刷机首次启动自动将 `OpenONU` 设为默认 LuCI 主题（`/luci-static/openonu`），默认主机名设为 `OpenONU`，内置完整简体中文（`zh_Hans`）语言包与 HTTPS 支持。
- **弹出式半透明磨砂选项卡模块管理**：点击顶栏分类或 **Modules** 按钮，平滑弹出毛玻璃（`backdrop-filter: blur(34px)`）模块化面板——左侧为垂直发光分类选项卡，右侧为带矢量图标的模块功能卡片网格，一键直达任意配置页。
- **`Ctrl / ⌘ + K` 全局秒搜与亮/暗双模切换**：支持中英文关键词实时跨模块模糊检索（键盘 `↑` `↓` `Enter` `Esc` 全快捷键操作）；顶栏支持一键无闪烁切换深空暗黑 / 亮色模式。

### 2.4 FullCone NAT、DAE eBPF 路由引擎、USB 3.0 轻 NAS 与异地组网
- **FullCone NAT 与流表旁路共存**：`fullconenat-nft`（含 `010/011/012` 修复）+ `libnftnl 1.3.2` + `nftables 1.1.7` + `firewall4` LuCI 独立开关。`firewall4` 自动跳过带策略标记的流量及 `tun*`/`utun*`/`tap*`/`dae*` 虚拟接口，确保普通直连流量继续满速走 Airoha PPE 硬件流表卸载。
- **DAE `v2.1.3` eBPF 流量路由与策略分流引擎**：官方 `dae-full-src.tar.xz` 源码编译（含 `trace` tag 与 `dae-geoip` / `dae-geosite`），内核完整开启 `DEBUG_INFO_BTF`、`BPF_EVENTS`、`KPROBES`、`CGROUP_BPF`、`XDP_SOCKETS`。
- **满速 USB 3.0 存储与 Samba 4 共享**：内置 `kmod-usb3`、UASP 高速协议（`kmod-usb-storage-uas`）、内核原生 `ntfs3` / `exfat` / `ext4` / `vfat` 与 UTF-8 中文编码、LuCI 挂载点（`block-mount`）、**Samba 4**（`luci-app-samba4`）、`wsdd2` Windows 网络邻居自动发现，以及 `luci-app-hd-idle` 机械硬盘休眠保护。
- **WireGuard 与 Tailscale 异地组网**：内置内核态 WireGuard（`kmod-wireguard`、`wireguard-tools`、`luci-proto-wireguard` 及 `qrencode` 网页端二维码生成）与 **Tailscale**（`kmod-tun` + `tailscale`）。

---

## 3. 刷机与快速配置指南

### 3.1 刷写 U-Boot 与固件（UBI 布局）
1. **备份校准与身份分区**：在原厂系统或临时 initramfs 中备份 `bosa`、`ri`、`factory` 或 `reservearea`（强烈建议同时备份整片闪存编程器固件）。
2. **刷入 UBI 版 U-Boot**：如 XG-040G-MD / XG-040G-MF 可刷入配套 Web 恢复版 U-Boot（基于 `pbs05/uboot-an758x`，带 `http://192.168.0.1` 中英文恢复页面与 TF-A BL31 1.4 GHz OPP 支持）。
3. **初始化 UBI 并恢复校准**：确认基础 UBI 卷（`fip`、`ubootenv`、`ubootenv2` 及对应机型的 `bosa`/`ri` 或 `factory`）完整，上传恢复原机备份的校准与身份数据。
4. **刷入 OpenONU 固件**：在 U-Boot 恢复页或现有 UBI OpenWrt 后台上传对应机型的 `openonu-*-squashfs-sysupgrade.itb`（核对 `SHA256SUMS.txt`）。重启后访问 **`https://192.168.1.1`**。
   - *注：若从旧固件保留配置升级，可在「系统 → 系统 → 语言和界面」中将主题切换为 **OpenONU**，或执行 `uci set luci.main.mediaurlbase='/luci-static/openonu' && uci commit luci`。*

### 3.2 常用 PON 调优选项（`/etc/config/pon` / 内核参数）
- **ALCL 联通 XG-PON OLT**：可在 `config pon 'pon0'` 下按需设置 `option omcc_version '0xb2'`、`option veip_entity_id '0x0701'`（`0x0a01` 与 `0xff01` 已默认内置）。
- **华为 CTC EPON OLT**：`option huawei_compat '1'`、`option force_service_ready '1'`、`option loid_padding 'leading'`（或 `'trailing'`）。
- **内核模块参数**：`/sys/module/airoha_xpon/parameters/xgpon_stock_bwmap`（默认 `-1` 自动）、`xgpon_rx_overrun_recovery`（默认开启）。

### 3.3 开启 1.4 GHz CPU 超频（可选，默认关闭 = 1.2 GHz）
> [!WARNING]
> **散热与 BL31 前置条件**：
> 1. 需先刷入带 1.4 GHz OPP 支持的 **`bl31-u-boot.fip`**（旧版未打补丁的 BL31 会被内核 `airoha-cpu-pmdomain` 自动探测并安全钳位在 `1.2 GHz`，不会崩溃或越界）。
> 2. 光猫为被动散热外壳，开启 `1.4 GHz` 会增加 SoC 发热，请确保良好通风或加装散热片/风扇并留意温度。

~~~sh
# 1. 查看 BL31 探测结果（应显示 max CPU OPP state: 18 (turbo supported)）
dmesg | grep airoha-cpu-pmdomain

# 2. 开启 1.4 GHz turbo-mode（开机自动生效，sysupgrade 自动保留 /etc/config/cpufreq）
uci set cpufreq.settings.boost='1'
uci commit cpufreq
/etc/init.d/cpufreq restart

# 3. 验证当前频率（kHz，应显示 1400000）与调频策略（默认 performance）
cat /sys/devices/system/cpu/cpufreq/policy0/scaling_governor
cat /sys/devices/system/cpu/cpufreq/policy0/cpuinfo_cur_freq

# 4. 恢复默认 1.2 GHz
uci set cpufreq.settings.boost='0' && uci commit cpufreq && /etc/init.d/cpufreq restart
~~~

### 3.4 USB 3.0 磁盘挂载与 Samba 4 共享（兼容 Windows 11 24H2+）
1. **挂载磁盘**：插入 USB 3.0 移动硬盘/U 盘，进入 LuCI **「系统 → 挂载点」**，点击「生成配置」，启用对应分区（如 `/mnt/sda1`）并保存应用。
2. **设置 Samba 账户密码**（Windows 11 24H2+ 默认禁止无密码匿名访客访问 SMB）：
   ~~~sh
   smbpasswd -a root
   ~~~
3. **配置共享目录**：进入 **「服务 → 网络共享」**，添加目录 `/mnt/sda1`，「允许用户」填写 `root`，取消勾选「只读」并保存应用，即可在电脑资源管理器通过 `\\192.168.1.1` 满速读写。

### 3.5 WireGuard 与 Tailscale 异地组网
- **WireGuard**：进入 **「网络 → 接口 → 添加新接口」**，协议选择 **WireGuard VPN**，生成密钥并添加对端后，点击界面内置的二维码按钮（`qrencode`）即可直接用手机 WireGuard 客户端扫码导入。
- **Tailscale**：
  ~~~sh
  /etc/init.d/tailscale enable && /etc/init.d/tailscale start
  tailscale up --advertise-routes=192.168.1.0/24 --accept-routes
  ~~~

### 3.6 启用 DAE v2.1.3 eBPF 流量路由与策略分流引擎
~~~sh
cp /etc/dae/config.dae.example /etc/dae/config.dae
chmod 0600 /etc/dae/config.dae
nano /etc/dae/config.dae   # 编辑路由与分流策略配置
uci set dae.config.enabled='1' && uci commit dae
/etc/init.d/dae enable && /etc/init.d/dae start
~~~
> **组网共存提示**：同时使用 DAE 与 Tailscale / WireGuard 时，请在 `/etc/dae/config.dae` 的路由规则中将 Tailscale 网段 `100.64.0.0/10`、WireGuard 网段以及 UDP 端口 `41641` / `51820` 设为 `direct` 直连放行。

---

## 4. 编译指南

### 4.1 云端自动编译（GitHub Actions）
进入仓库 **Actions → `Build OpenONU AN7581 & AN7583 Firmware (Linux 7.4 UBI .itb)` → Run workflow**，两台 Ubuntu 24.04 Runner 将并行编译全部 14 款 AN7581 与 2 款 AN7583 的 Linux `7.4-rc6` UBI `.itb` 固件，并自动汇总 `SHA256SUMS.txt` 发布至 **Releases**。

### 4.2 本地手动编译（Ubuntu 24.04 LTS）
~~~bash
# 1. 安装宿主机编译依赖（含编译 DAE eBPF 与内核 BTF 所需的 clang/llvm/lld 与 dwarves/pahole）
sudo apt-get update && sudo apt-get install -y \
  build-essential clang llvm lld dwarves flex bison g++ gawk gettext git \
  libncurses-dev libssl-dev libelf-dev libdw-dev libzstd-dev zlib1g-dev \
  python3-dev python3-setuptools python3-pyelftools swig rsync unzip \
  wget curl file time xsltproc zstd xz-utils cmake ninja-build pkg-config \
  cpio bc kmod libgnutls28-dev uuid-dev

# 2. 更新并安装 feeds
./scripts/feeds update -a && ./scripts/feeds install -a
python3 scripts/patch-feeds.py --strict

# 3a. 稳定版 Linux 6.18.66 LTS（以 XG-040G-MD 为例，XG-040G-MF 替换为 xg040gmf.config）
cat configs/xg040gmd.config configs/common.config > .config

# 3b. 测试版 Linux 7.4-rc6（额外叠加 configs/kernel-7.4.config）
cat configs/xg040gmd.config configs/common.config configs/kernel-7.4.config > .config

# 4. 生成配置并编译
make defconfig
make download -j8
make -j"$(nproc)"
~~~

---

## 5. 致谢与开源协议

- 基于 [OpenWrt](https://openwrt.org/)、Linux Kernel 及 [`OpenWRT-fanboy/OpenW1700k`](https://github.com/OpenWRT-fanboy/OpenW1700k) 构建。
- PON 光纤协议栈与板级支持源自 [`pbs05/ponwrt`](https://github.com/pbs05/ponwrt) 及社区 [`Li-tian-suo/ponwrt-hg5380a`](https://github.com/Li-tian-suo/ponwrt-hg5380a)。
- 本仓库遵循 **GPL-2.0** 开源协议发布（LuCI 相关组件遵循 **Apache-2.0** 协议），详见 [`LICENSE`](LICENSE)。
