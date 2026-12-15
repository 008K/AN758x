<div align="center">

<img src="package/luci-theme-openonu/htdocs/luci-static/openonu/logo_1024.png" width="88" height="88" alt="OpenONU Logo" />

# OpenONU

**面向 Airoha AN7581 / AN7583 与 Realtek RTL9617C（Taurus）两大光猫平台的新一代 OpenWrt 整合固件**

[English](README.md) | **简体中文**

[![Kernel](https://img.shields.io/badge/Kernel-Linux%207.4--rc6%20%2F%206.18.66%20LTS-394eff?style=flat-square&logo=linux&logoColor=white)](configs/kernel-7.4.config)
[![Airoha](https://img.shields.io/badge/Airoha-AN7581%20%26%20AN7583%20(16%20机型)-1f2da0?style=flat-square)](target/linux/airoha)
[![Realtek](https://img.shields.io/badge/Realtek-RTL9617C%20Taurus%20(10%20机型)-007f39?style=flat-square)](target/linux/rtl9617c)
[![Release](https://img.shields.io/github/v/release/OpenONU/OpenONU?style=flat-square&color=394eff)](https://github.com/OpenONU/OpenONU/releases)
[![License](https://img.shields.io/badge/License-GPL--2.0-404042?style=flat-square)](LICENSE)

</div>

---

**OpenONU** 是基于主线 OpenWrt 与前沿 **Linux `7.4-rc6`** 内核（Airoha 平台同时保留 Linux `6.18.66` LTS 本地构建支持）打造的高性能开源光猫固件发行版，一站式支持**两大主流 10G PON 光猫硬件平台**、共计 **26 款独立机型配置**：

1. **Airoha 达发 AN7581（四核）/ AN7583（双核）平台**（16 款 UBI FIT `.itb` 机型）：完整整合 `pbs05/ponwrt` XPON/GPON/EPON 协议栈、主线与社区最新硬件补丁、安全 **1.4 GHz CPU `turbo-mode` 超频**（默认 `1.2 GHz`），并针对无无线旗舰机型实施有线专用裁剪与硬件加速优化。
2. **Realtek 瑞昱 RTL9617C（Taurus，四核）平台**（10 款 FIT `.itb` 机型）：深度融合 `lyq1996/rtl9617c-openwrt` 与 `crysister/rtl9617c-immortalwrt` 双仓库的全部板级支持、净室平台驱动与漏洞稳定性修复，全面升级至 **Linux `7.4-rc6`** 内核；支持双核 800 MHz Taroko MIPS 硬件包引擎（**PE0/PE1 硬件卸载 + Wi-Fi WFO**）、RTL8852CE/RTL8192XBE AP 固件 `0.27.112`、原生 ARM64 FXS 语音、天翼 TYFZA1 FTTR FPGA/ASIC 控制、首包 L7 DPI QoS v2、IPTV v2 融合引擎与 Multi-WAN v2 多线调度。

双平台统一内置 **FullCone NAT**（O(1) 哈希表 + 批量 GC）、**DAE `v2.1.3` eBPF/BTF** 高性能流量路由与分流引擎、**满速 USB 3.0 UASP + Samba 4 轻 NAS**、**WireGuard & Tailscale** 异地组网，以及全新定制的 **OpenONU** 毛玻璃弹出式选项卡 LuCI 主题，均配备独立 GitHub Actions 云端自动化编译发布工作流。

<img width="1320" height="879" alt="OpenONU 中文界面浅色" src="https://github.com/user-attachments/assets/5314faad-570b-4e53-a41e-14320567e501" />
<img width="1314" height="878" alt="OpenONU 中文界面深色" src="https://github.com/user-attachments/assets/8c9434b7-ef4d-4d34-a177-15c3b94b02fb" />

> [!CAUTION]
> **刷机前务必备份原机光模块校准与身份分区**（如 `bosa`、`ri`、`factory`、`reservearea` 或原厂校准分区）！
> 丢失光模块校准数据将导致光口无法正常发光或无法在 OLT 注册上线。
> **严禁跨平台/跨芯片/跨机型混刷固件或 U-Boot**：`Airoha AN7581`、`Airoha AN7583` 与 `Realtek RTL9617C` 底层架构完全不同，切勿混刷。

---

## 1. 双光猫平台支持机型与产物矩阵（共 26 款）

云端 GitHub Actions 统一基于 **Linux `7.4-rc6`** 内核编译全系 FIT 固件（`openonu-*-squashfs-sysupgrade.itb` 与 `openonu-*-initramfs-recovery.itb`），并开启 `CONFIG_TARGET_PER_DEVICE_ROOTFS=y` 为每款机型生成互不污染的独立 rootfs（纯有线、Wi-Fi WFO、FXS 语音、FTTR FPGA/ASIC 各自精准按需打包）。

### 1.1 平台一：Airoha AN7581 & AN7583（`target/linux/airoha` · 16 款 UBI FIT `.itb`）

> [!IMPORTANT]
> **有线专用裁剪**：两款机型均无 Wi-Fi，已刻意排除 MT7916/MT7996 专属 WED / 98K NPU 补丁，避免破坏原版 NPU 固件加载；同时未强制启用 eip93（防止 DMA 优先级反转拖慢网速），AN7581 启用 ARM64 NEON AES，AN7583 启用 ARMv8 Crypto Extensions。

#### Airoha AN7581（`airoha/an7581` · 4× Cortex-A53 · ARM64 NEON AES · 最高 1.4 GHz Turbo）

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

#### Airoha AN7583（`airoha/an7583` · 2× Cortex-A53 · ARMv8 Crypto Extensions · 最高 1.4 GHz Turbo）

| 品牌 | 机型 | 编译 Profile | 无线 Wi-Fi | 硬件规格与刷机说明 |
| :--- | :--- | :--- | :---: | :--- |
| **Nokia** | XG-040G-MF (UBI) | `nokia_xg-040g-mf-ubi` | — | 1×2.5G (`lan1`, EN8811H) + 3×1G (`lan2..4`) + **满血 USB 3.0** + EN7572 PON |
| **FiberHome** | HG5580A / HG5380A (UBI) | `fiberhome_hg5580a-ubi` | — | **HG5580A 与 HG5380A 双机通刷 UBI 镜像**（1×2.5G YT8821 + 3×1G + `paged-bosa`/EN7572） |

#### Airoha 平台选型提示
- **`-usb-sfp` 版本选型警告**：在 AN7581 硬件上，USB 3.0 高速通道与一路 HSGMII 2.5G 共享同一条 SerDes 通道。`-usb-sfp` 变体会通过 `mediatek,u3p-dis-msk = <0x1>` 禁用 USB 3.0 并将其切给 `lan5`。**未做 USB 转 SFP 硬件改机的机器、或需要使用 USB 3.0 移动硬盘跑 Samba 4 的用户，请务必刷标准 `-ubi` 版本**。
- **双内核说明（`7.4-rc6` 与 `6.18.66` LTS）**：Airoha 源码树同时维护 `6.18.66` LTS 与 `7.4-rc6` 两套全量 `--fuzz=0` 补丁。云端 Releases 默认提供 `7.4-rc6` 固件；如需本地编译 `6.18.66` LTS，可按第 4 节说明构建。
- **AN7583 XG-PON 队列自愈**：针对上游 `pbs05/openwrt-pon-drivers#19` 报告的部分中国联通 XG-PON 环境下偶发 QDMA TX 队列卡死问题，固件已默认内置 `xgpon_rx_overrun_recovery` 与 `xgpon_stock_bwmap=-1`（AN7583 自动启用）。

---

### 1.2 平台二：Realtek RTL9617C / Taurus（`target/linux/rtl9617c` · 10 款 FIT `.itb`）

基于 **Linux `7.4-rc6`** 原生支持瑞昱 RTL9617C（Taurus）四核 Cortex-A53 10G PON SoC 与双核 800 MHz Taroko MIPS 硬件包引擎（`PE0`/`PE1`），完整整合 `lyq1996/rtl9617c-openwrt` 与 `crysister/rtl9617c-immortalwrt` 的全部 10 款机型与修复补丁。

| 品牌 | 机型 | 编译 Profile | 网口与光口 | 无线 Wi-Fi / WFO | FXS 语音 / FTTR 扩展 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **友华 Youhua** | PT1500-H10 2.5G | `youhua_pt1500_h10_2p5g` | 1×2.5G + 3×GE，10G PON | — | 原生 ARM64 FXS（Le964x） |
| **友华 Youhua** | PT1500-H01 2.5G | `youhua_pt1500_h01_2p5g` | 1×2.5G + 3×GE，10G PON | — | — |
| **友华 Youhua** | PT1570-H10-CU 2.5G | `youhua_pt1570_h10_cu_2p5g` | 1×2.5G + 3×GE，10G PON | RTL8852CE + RTL8192XBE（WFO） | 原生 ARM64 FXS（Le964x） |
| **友华 Youhua** | PT1570-H10-CT 2.5G | `youhua_pt1570_h10_ct_2p5g` | 1×2.5G + 3×GE，10G PON | RTL8852CE + RTL8192XBE（WFO + 共享 LED） | 原生 ARM64 FXS（Le964x） |
| **友华 Youhua** | PT1570-R10 4GE | `youhua_pt1570_r10_4ge` | 4×GE，10G PON | RTL8852CE + RTL8192XBE（WFO） | — |
| **天翼 Tianyi** | TYFCA1 2.5G（RTL9607DM） | `tianyi_tyfca1_2p5g` | 1×2.5G + 3×GE，GPON/EPON | RTL8852CE + RTL8192XBE（WFO） | — |
| **天翼 Tianyi** | TYFZA1 2.5G（FPGA） | `tianyi_tyfza1_2p5g` | 1×2.5G + 3×GE，10G PON | RTL8852CE + RTL8192XBE（WFO） | PEF31001 FXS + 紫光 2.5G FTTR FPGA |
| **天翼 Tianyi** | TYFZA1 4GE（FPGA） | `tianyi_tyfza1_4ge` | 4×GE，10G PON | RTL8852CE + RTL8192XBE（WFO） | PEF31001 FXS + 紫光 2.5G FTTR FPGA |
| **天翼 Tianyi** | TYFZA1 2.5G（ASIC） | `tianyi_tyfza1_2p5g_asic` | 1×2.5G + 3×GE，10G PON | RTL8852CE + RTL8192XBE（WFO） | PEF31001 FXS + UMM1001M FTTR ASIC |
| **天翼 Tianyi** | TYFZA1 4GE（ASIC） | `tianyi_tyfza1_4ge_asic` | 4×GE，10G PON | RTL8852CE + RTL8192XBE（WFO） | PEF31001 FXS + UMM1001M FTTR ASIC |

---

## 2. 核心架构与补丁清单

### 2.1 Airoha AN7581 / AN7583 平台架构（`target/linux/airoha` & `package/pon/`）
- **PON 驱动与用户态协议栈**：
  - 完整整合 `pbs05/openwrt-pon-drivers` 与 `pbs05/openwrt-pon-userspace`（`airoha-pon-frontends` 含 `en7572` 与 `paged-bosa` GN28L95/UX3363 驱动、`airoha-xpon`、`airoha-ponctl`、`airoha-pon-daemons`、`airoha-pon-debug`、`luci-app-pon`、`luci-app-iptv`）。
  - **激光安全与断流自愈**：修复 10G-EPON 下 A0 擦除而 A2 已校准时的 107 mA 激光器过驱风险（PR #7 + PR #5）；支持 XGS-PON 9.95328 Gb/s 突发配置与 EqD 4× 溢出保护（PR #14 + PR #18）；支持 EN7572 冷启动 `SYS_TX_READY` 防抖、EPON LLID 卡死重开与 XG-PON O5 `RX MBI FIFO overrun` (`0x180`) 自动复位恢复。
  - **多厂商 OLT 兼容**：保留 OLT 下发的全部 CTC VLAN 实例（`BTreeMap`，上限 32）；完整支持 **华为 OLT** 私有能力 ME（`0xfff9`/`0xffb1`）与 `huawei_compat`，以及 **中国联通 ALCL** XG-PON OLT（`OLT-G 0`、`ANI-G 0x8001` SR、`VEIP 0xff01`、可选 `veip_entity_id`、`omcc_version = '0xb2'`）；IPTV 组播桥端口自动配置 `learning=0` / `isolate=1` 修复 1302 报错。
  - **安全加固与防砖**：OMCI MSK / PLOAM 密钥错误路径 `memzero_explicit()` 清零、`/tmp/pon-board-data.bin` 符号链接拦截、`0600` 备份权限、16 MiB 身份镜像上限、加固版 `airoha_require_ubi_layout()` 防砖校验与独立 GDM MAC 偏移（`933`）。
- **安全 1.4 GHz CPU `turbo-mode` 超频**：
  - 保留原厂 `smcc_opp0..14` = `500..1200 MHz` 1:1 映射并追加 `smcc_opp15..18` = `1250 / 1300 / 1350 / 1400 MHz`（默认 `boost=0` 保持 1.2 GHz）。配套 U-Boot TF-A BL31 补丁暴露 `AVS_OP_GET_MAX_OPP (0xddddddd3)`；内核 `airoha-cpu-pmdomain`（`607-05`）在未打补丁的旧版 BL31 上自动钳位至 `1.2 GHz` 防止死机。
- **有线专用裁剪与硬件加速**：
  - **有线专用裁剪**：两款机型（XG-040G-MD / XG-040G-MF）均无 Wi-Fi，已刻意排除 MT7916/MT7996 专属 WED / 98K NPU 补丁，避免破坏原版 NPU 固件加载；同时未强制启用 eip93（防止 DMA 优先级反转拖慢网速），AN7581 启用 ARM64 NEON AES，AN7583 启用 ARMv8 Crypto Extensions。
  - **以太网 / PPE / PCS 与闪存**：平行 NAND + MediaTek ECC（`140`/`141`）、SPI-NAND BMT 与多厂商闪存扩展；L2/L3 PPE 硬件流表卸载（`930`–`961`）、SRAM 拥塞阈值初始化（`947`，修复 2.5G→1G 突发丢包）、外部 PHY HSGMII RX 失锁恢复（`948`/`949`）、双 PPE MTU/UPDMEM 同步（`952`/`953`）、一致性 NPU 邮箱 DMA（`924`）、`pon0` 自动关 GRO 与 `ubi.fm_autoconvert=1`。

### 2.2 Realtek RTL9617C（Taurus）Linux `7.4-rc6` 平台架构（`target/linux/rtl9617c/`）
- **净室 SoC / 网络 / PON 驱动全面升级至 Linux `7.4-rc6`（`files-7.4/`）**：
  - `rtl9617c-ni` / `fe` / `te`：`phylink`、`page_pool`、硬件 L2/L3 流表卸载、8-VoQ ETS + 硬件 TBF + WRED + POL1/POL2、细分 RX 丢包统计、`rtl_ni_reset_rmw()` 并发锁保护修复（合并自 `cry`）与 Port 4/6 2.5G SerDes 10/100M 协商修复。
  - `rtl9617c-pon` + `rtl9617c-bosa`：原生 10G EPON / XG(S)-PON MAC、EPON PDC 与 XGTC OMCC AES 重试修复、I2C BOSA DDMI 与 NVMEM 校准、`realtek,taurus-soc` `syscon` 寄存器串行化、`120 °C` 温控临界保护与 TrustZone `no-map;` 隔离。
  - **Linux 7.4 内核 API 完整迁移**：适配 `irq_domain_create_linear(of_fwnode_handle(np), ...)`、DesignWare PCIe `msi_irq_domain`、Per-netns 邻居表 `arp_table()` / `ipv6_neigh_lookup()`、7.4 新版 AES 加密库（`struct aes_enckey`/`aes_prepareenckey` 与 `struct aes_key`/`aes_preparekey`）、`<linux/hex.h>` 以及适配 binutils 2.45+ 的 `CONFIG_ARM64_LSUI=y`。
- **全部 40 个内核补丁零 Fuzz 升级至 Linux `7.4-rc6`（`patches-7.4/`）**：
  - 重构 Netfilter Flowtable 卸载栈以适配 7.4 统一 `info->dev` 模型，新增 `upper_ifidx` 支持 macvlan/VLAN/PPPoE 上层接口自动拆除（`652`/`658`）；将 `flow_offload_tuple` 位域由 `u16` 扩展至 `u32` 解决 16-bit 溢出（`654`）；完整支持 L2TP / PPTP / DS-Lite / 6RD 硬件流表卸载（`654`/`656` 与 7.4 上游 `ip6_tnl_fill_forward_path()` 融合）；适配 `kmalloc_obj()`（`655`）、L2 填充裁剪（`657`）、网桥 `br_fdb_dst_port()` 硬件 FDB 学习（`660`）以及 7.4 `dst_release()` 提前释放下的邻居恢复 UAF 修复（`661`）。
- **双核 800 MHz Taroko MIPS 硬件包引擎、Wi-Fi WFO、FXS 与 FTTR**：
  - **PE 硬件卸载与 Wi-Fi WFO**：通过 Clang/LLVM/LLD 从源码编译裸机 Taroko MIPS 固件 `pe-offload.bin` 与 `pe-radio.bin`，配套 `kmod-rtl9617c-pe`、`kmod-rtl9617c-wfo` 与 `rtl9617c-wfo.h` ABI 一致性校验。
  - **AX3000 双频无线**：内置 `rtw89`（`RTL8852CE` + `RTL8192XBE`）及 AP 专用固件 `0.27.112`（[`package/firmware/rtw89-ap-firmware`](package/firmware/rtw89-ap-firmware/Makefile)），支持 `youhua_pt1570_h10_ct_2p5g` 双频共享 Wi-Fi LED 指示灯。
  - **原生 ARM64 FXS 与 FTTR 控制**：带语音口机型预装 `kmod-rtl9617c-fxs` + `luci-app-rtl9617c-fxs`；天翼 TYFZA1 FPGA/ASIC 机型预装 `openwrt-fttr` + `luci-app-fttr` + `kmod-tyfza1-cane-fpga` 并集成 `spi0_fpga_pins` 高阻引脚修复。
  - **RTL9617C 全套原生 LuCI 面板**：涵盖 `luci-app-rtl9617c-pon`（Rust OMCI 协议栈 `rtl9617c-pon-control`）、`-pe`、`-qos-v2`（首包 L7 DPI `kmod-rtl9617c-dpi` 已升级适配 Linux 7.4 AES API）、`-iptv-v2`（内置零依赖 C11 `rtl9617c-iptv-msd` FCC/RTSP/环形缓存中心 + `rtl9617c-iptv-m2u-joiner` + `udpxy` + `omcproxy` 双 VLAN IGMP/WRONGVIF 修复）、`-multiwan`、`-status-temp` 与 `-client-stats`。
  - **FIT / UBI 升级防砖加固**：整合 `fitblk` `fit_release_dev` 等待、`nand.sh` UBI EBUSY 自动重试与 `stage2` 清理补丁。

### 2.3 双平台共享核心能力（OpenONU 主题、FullCone NAT、DAE、NAS 与异地组网）
- **OpenONU 定制毛玻璃主题（`luci-theme-openonu`）**：刷机首次启动默认启用（`/luci-static/openonu`，默认简体中文 + HTTPS），具备弹出式磨砂（`backdrop-filter: blur(34px)`）选项卡模块管理、`Ctrl / ⌘ + K` 中英文全局秒搜与亮/暗双模一键无闪烁切换。
- **FullCone NAT 与流表旁路共存**：升级版 `fullconenat-nft`（O(1) 哈希表 + 批量 GC）+ `libnftnl` + `nftables` + `firewall4` LuCI 开关；`firewall4` 自动对策略标记流量与虚拟隧道接口（`tun*`/`utun*`/`tap*`/`dae*`）绕过硬件流表，普通直连流量满速保留硬件卸载。
- **DAE `v2.1.3` eBPF 流量路由与策略分流引擎**：官方源码编译并附带 `dae-geoip` / `dae-geosite`，双平台内核均完整启用 `DEBUG_INFO_BTF`、`BPF_EVENTS`、`KPROBES`、`CGROUP_BPF`、`XDP_SOCKETS`。
- **满速 USB 3.0 存储与 Samba 4 共享**：内置 `kmod-usb3`、UASP（`kmod-usb-storage-uas`）、内核原生 `ntfs3` / `exfat` / `ext4` / `vfat`（UTF-8）、LuCI 挂载点、**Samba 4**（`luci-app-samba4`）、`wsdd2` 与 `luci-app-hd-idle`。
- **WireGuard & Tailscale 异地组网**：内置内核态 WireGuard（`kmod-wireguard`、`wireguard-tools`、`luci-proto-wireguard` 及 LuCI `qrencode` 二维码）与 **Tailscale**（`kmod-tun` + `tailscale`）。

---

## 3. 刷机与快速配置指南

### 3.1 Airoha AN7581 / AN7583 刷机步骤（UBI 布局）
1. **备份校准与身份分区**：在原厂系统或临时 initramfs 中备份 `bosa`、`ri`、`factory` 或 `reservearea`（强烈建议保留完整编程器备份）。
2. **刷入 UBI 版 U-Boot**：如 XG-040G-MD / XG-040G-MF 可刷入配套 Web 恢复版 U-Boot（基于 `pbs05/uboot-an758x`，带 `http://192.168.0.1` 恢复页面与 TF-A BL31 1.4 GHz OPP 支持）。
3. **初始化 UBI 并恢复校准**：确认 `fip`、`ubootenv`、`ubootenv2` 及对应机型的 `bosa`/`ri` 或 `factory` 卷完整，恢复原机校准数据。
4. **刷入 OpenONU 固件**：上传对应机型的 `openonu-*-squashfs-sysupgrade.itb`（核对 `SHA256SUMS.txt`）。重启后访问 **`https://192.168.1.1`**。

### 3.2 Realtek RTL9617C 刷机步骤（FIT `.itb`）
1. **备份原厂分区**：首次刷机前务必完整备份 NAND 与原厂校准分区。
2. **核对机型标识**：执行 `cat /tmp/sysinfo/board_name` 确认精确型号（注意 `pt1500-h10` 与 `pt1500-h01`、`pt1570-h10-cu` 与 `pt1570-h10-ct`、`tyfza1` FPGA 版与 ASIC 版互不通用）。
3. **首次安装 / 救砖**：可通过 U-Boot TFTP 加载 `openonu-*-rtl9617c-generic-<机型>-initramfs-recovery.itb` 内存启动验证，再刷入正式镜像。
4. **日常升级**：务必先校验再刷写：
   ~~~sh
   sysupgrade -T openonu-*-rtl9617c-generic-<机型>-squashfs-sysupgrade.itb
   sysupgrade openonu-*-rtl9617c-generic-<机型>-squashfs-sysupgrade.itb
   ~~~

### 3.3 常用 PON 调优说明
- **Airoha 平台（`/etc/config/pon`）**：
  - **ALCL 联通 XG-PON OLT**：按需设置 `option omcc_version '0xb2'`、`option veip_entity_id '0x0701'`（`0x0a01` 与 `0xff01` 已内置）。
  - **华为 CTC EPON OLT**：`option huawei_compat '1'`、`option force_service_ready '1'`、`option loid_padding 'leading'`（或 `'trailing'`）。
  - **内核模块参数**：`/sys/module/airoha_xpon/parameters/xgpon_stock_bwmap`（默认 `-1` 自动）、`xgpon_rx_overrun_recovery`（默认开启）。
- **Realtek RTL9617C 平台**：直接在 **OpenONU LuCI** 网页端管理 PON 模式（10G EPON / XG-PON / XGS-PON / GPON）、LOID/SN/OMCI 身份、PE 硬件卸载、QoS v2 DPI、IPTV v2、Multi-WAN、FXS 与 FTTR。

### 3.4 开启 1.4 GHz CPU 超频（仅限 Airoha AN7581 / AN7583，默认 1.2 GHz）
> [!WARNING]
> 需先刷入带 1.4 GHz OPP 支持的 **`bl31-u-boot.fip`**（旧版未打补丁 BL31 会被内核安全钳位在 `1.2 GHz`），并确保良好散热。

~~~sh
dmesg | grep airoha-cpu-pmdomain
uci set cpufreq.settings.boost='1' && uci commit cpufreq && /etc/init.d/cpufreq restart
cat /sys/devices/system/cpu/cpufreq/policy0/cpuinfo_cur_freq
# 恢复默认 1.2 GHz：
uci set cpufreq.settings.boost='0' && uci commit cpufreq && /etc/init.d/cpufreq restart
~~~

### 3.5 USB 3.0 磁盘挂载与 Samba 4 共享（兼容 Windows 11 24H2+）
1. 插入 USB 存储设备，在 **「系统 → 挂载点」** 生成并启用分区挂载（如 `/mnt/sda1`）。
2. 设置 Samba 账户密码（Windows 11 24H2+ 默认禁止无密码访客登录）：
   ~~~sh
   smbpasswd -a root
   ~~~
3. 在 **「服务 → 网络共享」** 添加共享目录（允许用户填 `root`，取消勾选只读）并保存，即可通过 `\\192.168.1.1` 满速读写。

### 3.6 WireGuard、Tailscale 与 DAE `v2.1.3` eBPF 引擎
- **WireGuard**：在 **「网络 → 接口 → 添加新接口」** 选择 **WireGuard VPN**，生成密钥并直接使用内置二维码（`qrencode`）扫码导入。
- **Tailscale**：
  ~~~sh
  /etc/init.d/tailscale enable && /etc/init.d/tailscale start
  tailscale up --advertise-routes=192.168.1.0/24 --accept-routes
  ~~~
- **DAE eBPF 流量路由引擎**：
  ~~~sh
  cp /etc/dae/config.dae.example /etc/dae/config.dae && chmod 0600 /etc/dae/config.dae
  nano /etc/dae/config.dae
  uci set dae.config.enabled='1' && uci commit dae
  /etc/init.d/dae enable && /etc/init.d/dae start
  ~~~
  > **组网共存提示**：同时使用 DAE 与 Tailscale / WireGuard 时，请将 `100.64.0.0/10`、WireGuard 网段及 UDP 端口 `41641` / `51820` 设为 `direct` 直连放行。

---

## 4. 编译指南

### 4.1 云端自动编译（GitHub Actions）
仓库 **Actions** 页面提供两套独立并行工作流，均可一键手动触发并自动生成 `SHA256SUMS.txt` 发布至 **Releases**：
- **Airoha AN7581 & AN7583（16 机型）**：**`Build OpenONU AN7581 & AN7583 Firmware (Linux 7.4 UBI .itb)`**（[`.github/workflows/build-firmware.yml`](.github/workflows/build-firmware.yml)）
- **Realtek RTL9617C（10 机型）**：**`Build OpenONU RTL9617C Fleet (Linux 7.4 FIT .itb)`**（[`.github/workflows/build-rtl9617c.yml`](.github/workflows/build-rtl9617c.yml)）

### 4.2 本地手动编译（Ubuntu 24.04 LTS）
~~~bash
# 1. 安装宿主机编译依赖（含 eBPF/BTF 与 Taroko MIPS PE 固件所需的 clang/llvm/lld 与 dwarves）
sudo apt-get update && sudo apt-get install -y \
  build-essential clang llvm lld dwarves flex bison g++ gawk gettext git \
  libncurses-dev libssl-dev libelf-dev libdw-dev libzstd-dev zlib1g-dev \
  python3-dev python3-setuptools python3-pyelftools swig rsync unzip \
  wget curl file time xsltproc zstd xz-utils cmake ninja-build pkg-config \
  cpio bc kmod libgnutls28-dev uuid-dev

# 2. 更新、打补丁并安装 feeds（须在 update -i 与 install -a 之前运行 patch-feeds.py）
./scripts/feeds update -a
python3 scripts/patch-feeds.py --strict
./scripts/feeds update -i
./scripts/feeds install -a

# 3a. Airoha AN7581/AN7583 — Linux 7.4-rc6（去掉 kernel-7.4.config 可编译 Linux 6.18.66 LTS）
cat configs/xg040gmd.config configs/common.config configs/kernel-7.4.config > .config

# 3b. Realtek RTL9617C — Linux 7.4-rc6（以友华 PT1570-H10-CU 2.5G 为例）
{
  echo "CONFIG_TARGET_rtl9617c=y"
  echo "CONFIG_TARGET_rtl9617c_generic=y"
  echo "CONFIG_TARGET_rtl9617c_generic_DEVICE_youhua_pt1570_h10_cu_2p5g=y"
  cat configs/rtl9617c.config
} > .config

# 4. 生成配置并编译
make defconfig
make download -j8
make -j"$(nproc)"
~~~

---

## 5. 致谢与开源协议

- 基于 [OpenWrt](https://openwrt.org/)、Linux Kernel 及 [`OpenWRT-fanboy/OpenW1700k`](https://github.com/OpenWRT-fanboy/OpenW1700k) 构建。
- **Airoha AN7581 / AN7583** PON 协议栈与板级支持源自 [`pbs05/ponwrt`](https://github.com/pbs05/ponwrt) 及 [`Li-tian-suo/ponwrt-hg5380a`](https://github.com/Li-tian-suo/ponwrt-hg5380a)。
- **Realtek RTL9617C（Taurus）** 平台驱动、设备树、PE/WFO/FXS/FTTR 软件包与修复补丁移植自 [`lyq1996/rtl9617c-openwrt`](https://github.com/lyq1996/rtl9617c-openwrt)、[`crysister/rtl9617c-immortalwrt`](https://github.com/crysister/rtl9617c-immortalwrt)、[`crysister/rtl9617c-packages`](https://github.com/crysister/rtl9617c-packages)、[`crysister/rtl9617c-toys`](https://github.com/crysister/rtl9617c-toys) 及 [`LazuliKao/openwrt-fttr`](https://github.com/LazuliKao/openwrt-fttr)。
- 本仓库遵循 **GPL-2.0** 开源协议发布（LuCI 相关组件遵循 **Apache-2.0** 协议），详见 [`LICENSE`](LICENSE)。
