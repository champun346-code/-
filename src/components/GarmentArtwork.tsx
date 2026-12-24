import React, { useEffect, useId, useState } from 'react';
import { GarmentArtConfig } from '../types/store';

interface GarmentArtworkProps {
  artConfig: GarmentArtConfig;
  imageUrl?: string;
  alt: string;
  className?: string;
}

export const GarmentArtwork: React.FC<GarmentArtworkProps> = ({
  artConfig,
  imageUrl,
  alt,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');

  useEffect(() => {
    setImgFailed(false);
  }, [imageUrl]);

  if (imageUrl && imageUrl.trim() && !imgFailed) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden ${className}`}
        style={{ backgroundColor: artConfig.bgColor }}
      >
        <img
          src={imageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  const {
    type,
    bgColor,
    bgAccent,
    primaryColor,
    secondaryColor,
    detailColor,
    pattern = 'none',
  } = artConfig;

  const patId = `pat-${uid}`;
  const gradId = `grad-${uid}`;
  const shadowId = `sh-${uid}`;

  const renderPattern = () => {
    switch (pattern) {
      case 'waffle':
        return (
          <pattern id={patId} width="12" height="12" patternUnits="userSpaceOnUse">
            <rect width="12" height="12" fill={primaryColor} />
            <rect x="2" y="2" width="8" height="8" rx="1.5" fill={secondaryColor} opacity="0.55" />
          </pattern>
        );
      case 'stripe':
        return (
          <pattern id={patId} width="16" height="16" patternUnits="userSpaceOnUse">
            <rect width="16" height="16" fill={primaryColor} />
            <rect x="0" y="6" width="16" height="5" fill={secondaryColor} opacity="0.92" />
          </pattern>
        );
      case 'gingham':
        return (
          <pattern id={patId} width="18" height="18" patternUnits="userSpaceOnUse">
            <rect width="18" height="18" fill={primaryColor} />
            <rect x="0" y="0" width="9" height="18" fill={secondaryColor} opacity="0.45" />
            <rect x="0" y="0" width="18" height="9" fill={secondaryColor} opacity="0.45" />
          </pattern>
        );
      case 'quilt':
        return (
          <pattern id={patId} width="26" height="26" patternUnits="userSpaceOnUse">
            <rect width="26" height="26" fill={primaryColor} />
            <path
              d="M13 0 L26 13 L13 26 L0 13 Z"
              fill="none"
              stroke={secondaryColor}
              strokeWidth="1.4"
              strokeDasharray="3 2"
            />
          </pattern>
        );
      case 'rib':
        return (
          <pattern id={patId} width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill={primaryColor} />
            <line x1="4" y1="0" x2="4" y2="8" stroke={secondaryColor} strokeWidth="1.6" opacity="0.55" />
          </pattern>
        );
      case 'corduroy':
        return (
          <pattern id={patId} width="7" height="7" patternUnits="userSpaceOnUse">
            <rect width="7" height="7" fill={primaryColor} />
            <line x1="2.5" y1="0" x2="2.5" y2="7" stroke={secondaryColor} strokeWidth="1.5" opacity="0.55" />
            <line x1="5.5" y1="0" x2="5.5" y2="7" stroke="#FFFFFF" strokeWidth="0.7" opacity="0.25" />
          </pattern>
        );
      case 'floral':
        return (
          <pattern id={patId} width="32" height="32" patternUnits="userSpaceOnUse">
            <rect width="32" height="32" fill={primaryColor} />
            <circle cx="9" cy="10" r="2.2" fill={secondaryColor} opacity="0.82" />
            <circle cx="12.5" cy="11.5" r="1.5" fill={detailColor} opacity="0.7" />
            <circle cx="24" cy="24" r="2.1" fill={secondaryColor} opacity="0.75" />
            <circle cx="20.5" cy="22.5" r="1.4" fill={detailColor} opacity="0.65" />
            <circle cx="25" cy="7" r="1.1" fill={secondaryColor} opacity="0.5" />
          </pattern>
        );
      default:
        return null;
    }
  };

  const fabricFill = pattern === 'none' ? primaryColor : `url(#${patId})`;
  const strokeMain = 'rgba(44, 42, 41, 0.14)';

  const renderGarment = () => {
    switch (type) {
      case 'quilted_vest':
        return (
          <g filter={`url(#${shadowId})`}>
            <path
              d="M114 78 C114 78 136 96 150 116 C164 96 186 78 186 78 L214 90 C210 118 214 134 228 142 L222 256 C222 268 212 276 200 276 H100 C88 276 78 268 78 256 L72 142 C86 134 90 118 86 90 Z"
              fill={fabricFill}
              stroke={strokeMain}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <line x1="150" y1="116" x2="150" y2="275" stroke={secondaryColor} strokeWidth="2.5" />
            <path
              d="M114 78 C126 95 138 108 150 116 C162 108 174 95 186 78"
              fill="none"
              stroke={secondaryColor}
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M78 254 C78 268 90 276 102 276 H198 C210 276 222 268 222 254"
              fill="none"
              stroke={secondaryColor}
              strokeWidth="4.5"
            />
            {[140, 178, 216, 252].map((y) => (
              <g key={y}>
                <circle cx="150" cy={y} r="6.5" fill={detailColor} />
                <circle cx="148" cy={y - 1.5} r="1" fill="#F8F4EC" opacity="0.8" />
                <circle cx="152" cy={y + 1.5} r="1" fill="#F8F4EC" opacity="0.8" />
              </g>
            ))}
          </g>
        );

      case 'knit_cardigan':
        return (
          <g filter={`url(#${shadowId})`}>
            <path
              d="M112 84 C128 100 172 100 188 84 L224 100 L262 214 L232 226 L208 156 V270 H92 V156 L68 226 L38 214 L76 100 Z"
              fill={fabricFill}
              stroke={strokeMain}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <rect x="92" y="254" width="116" height="16" rx="2" fill={secondaryColor} opacity="0.7" />
            <rect x="37" y="205" width="32" height="13" rx="2" transform="rotate(20 53 211)" fill={secondaryColor} opacity="0.75" />
            <rect x="231" y="205" width="32" height="13" rx="2" transform="rotate(-20 247 211)" fill={secondaryColor} opacity="0.75" />
            <line x1="150" y1="98" x2="150" y2="270" stroke={secondaryColor} strokeWidth="6" />
            <path d="M112 84 C126 102 174 102 188 84" fill="none" stroke={secondaryColor} strokeWidth="6" strokeLinecap="round" />
            {[124, 158, 192, 226, 256].map((y) => (
              <g key={y}>
                <circle cx="150" cy={y} r="5.5" fill={detailColor} />
                <circle cx="148.5" cy={y} r="0.9" fill="#FAF8F5" />
                <circle cx="151.5" cy={y} r="0.9" fill="#FAF8F5" />
              </g>
            ))}
          </g>
        );

      case 'trench_coat':
        return (
          <g filter={`url(#${shadowId})`}>
            <path
              d="M114 70 H186 L228 96 L262 216 L232 224 L208 148 L224 288 H76 L92 148 L68 224 L38 216 L72 96 Z"
              fill={fabricFill}
              stroke={strokeMain}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M114 70 L150 116 L108 128 Z" fill={secondaryColor} stroke={strokeMain} strokeWidth="1" />
            <path d="M186 70 L150 116 L192 128 Z" fill={secondaryColor} stroke={strokeMain} strokeWidth="1" />
            <line x1="150" y1="116" x2="150" y2="288" stroke={secondaryColor} strokeWidth="2" />
            <rect x="86" y="190" width="128" height="12" rx="4" fill={secondaryColor} />
            <rect x="142" y="187" width="16" height="18" rx="3" fill="none" stroke={detailColor} strokeWidth="2.5" />
            {[140, 168].map((y) => (
              <g key={y}>
                <circle cx="136" cy={y} r="5" fill={detailColor} />
                <circle cx="164" cy={y} r="5" fill={detailColor} />
              </g>
            ))}
            <rect x="102" y="220" width="28" height="28" rx="3" fill="none" stroke={secondaryColor} strokeWidth="2" />
            <rect x="170" y="220" width="28" height="28" rx="3" fill="none" stroke={secondaryColor} strokeWidth="2" />
          </g>
        );

      case 'fleece_jacket':
        return (
          <g filter={`url(#${shadowId})`}>
            <path
              d="M116 74 H184 L188 94 L226 106 L262 214 L230 226 L206 156 V268 H94 V156 L70 226 L38 214 L74 106 L112 94 Z"
              fill={fabricFill}
              stroke={strokeMain}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <rect x="116" y="72" width="68" height="22" rx="7" fill={secondaryColor} />
            <line x1="150" y1="94" x2="150" y2="268" stroke={detailColor} strokeWidth="2.6" strokeDasharray="3 2" />
            <rect x="164" y="132" width="32" height="36" rx="4" fill={secondaryColor} opacity="0.65" />
            <line x1="166" y1="142" x2="194" y2="142" stroke={detailColor} strokeWidth="1.6" />
          </g>
        );

      case 'waffle_set':
        return (
          <g filter={`url(#${shadowId})`}>
            <path
              d="M104 60 C118 72 146 72 160 60 L194 74 L214 148 L192 155 L176 112 V176 H88 V112 L72 155 L50 148 L70 74 Z"
              fill={fabricFill}
              stroke={strokeMain}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path d="M104 60 C118 74 146 74 160 60" fill="none" stroke={secondaryColor} strokeWidth="5" strokeLinecap="round" />
            <path
              d="M142 184 H234 L244 294 H206 L188 228 L170 294 H132 Z"
              fill={fabricFill}
              stroke={strokeMain}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <rect x="142" y="182" width="92" height="16" rx="4" fill={secondaryColor} />
            <rect x="132" y="282" width="38" height="12" rx="3" fill={secondaryColor} opacity="0.8" />
            <rect x="206" y="282" width="38" height="12" rx="3" fill={secondaryColor} opacity="0.8" />
          </g>
        );

      case 'stripe_tee':
        return (
          <g filter={`url(#${shadowId})`}>
            <path
              d="M104 92 C122 106 178 106 196 92 L228 108 L266 206 L236 218 L208 156 V266 H92 V156 L64 218 L34 206 L72 108 Z"
              fill={fabricFill}
              stroke={strokeMain}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M104 92 C122 112 178 112 196 92"
              fill="none"
              stroke={secondaryColor}
              strokeWidth="7"
              strokeLinecap="round"
            />
            <rect x="92" y="254" width="116" height="12" rx="2" fill={secondaryColor} opacity="0.25" />
          </g>
        );

      case 'sailor_blouse':
        return (
          <g filter={`url(#${shadowId})`}>
            <path
              d="M110 88 H190 L226 106 L256 206 L228 214 L204 152 V262 H96 V152 L72 214 L44 206 L74 106 Z"
              fill={fabricFill}
              stroke={strokeMain}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M106 88 C94 122 118 148 150 132 C182 148 206 122 194 88 Z"
              fill="#FFFFFF"
              stroke={secondaryColor}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {[154, 186, 218].map((y) => (
              <circle key={y} cx="150" cy={y} r="3.6" fill={detailColor} />
            ))}
            <rect x="44" y="200" width="28" height="10" rx="5" transform="rotate(16 58 205)" fill={secondaryColor} />
            <rect x="228" y="200" width="28" height="10" rx="5" transform="rotate(-16 242 205)" fill={secondaryColor} />
          </g>
        );

      case 'sweatshirt':
        return (
          <g filter={`url(#${shadowId})`}>
            <path
              d="M114 88 C128 100 172 100 186 88 L228 106 L262 212 L230 222 L206 154 V264 H94 V154 L70 222 L38 212 L72 106 Z"
              fill={fabricFill}
              stroke={strokeMain}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path d="M114 88 C128 102 172 102 186 88" fill="none" stroke={secondaryColor} strokeWidth="9" strokeLinecap="round" />
            <path d="M142 102 L150 116 L158 102" fill="none" stroke={secondaryColor} strokeWidth="2.5" strokeLinecap="round" />
            <rect x="94" y="248" width="112" height="16" rx="2" fill={secondaryColor} />
            <rect x="37" y="204" width="32" height="12" rx="2" transform="rotate(18 53 210)" fill={secondaryColor} />
            <rect x="231" y="204" width="32" height="12" rx="2" transform="rotate(-18 247 210)" fill={secondaryColor} />
            <circle cx="150" cy="176" r="14" fill="none" stroke={detailColor} strokeWidth="1.6" opacity="0.65" />
            <text x="150" y="180" textAnchor="middle" fill={detailColor} fontSize="11" fontFamily="Cormorant Garamond, serif" opacity="0.85">
              W
            </text>
          </g>
        );

      case 'linen_shirt':
        return (
          <g filter={`url(#${shadowId})`}>
            <path
              d="M118 82 H182 L226 102 L258 206 L228 216 L204 152 V264 C170 272 130 272 96 264 V152 L72 216 L42 206 L74 102 Z"
              fill={fabricFill}
              stroke={strokeMain}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <rect x="118" y="76" width="64" height="14" rx="4" fill={secondaryColor} />
            <line x1="150" y1="90" x2="150" y2="269" stroke={secondaryColor} strokeWidth="2" />
            {[116, 148, 180, 212, 244].map((y) => (
              <circle key={y} cx="150" cy={y} r="3.4" fill={detailColor} />
            ))}
            <rect x="166" y="132" width="26" height="30" rx="3" fill="none" stroke={secondaryColor} strokeWidth="1.8" />
          </g>
        );

      case 'rib_turtleneck':
        return (
          <g filter={`url(#${shadowId})`}>
            <rect x="120" y="64" width="60" height="36" rx="8" fill={fabricFill} stroke={strokeMain} strokeWidth="1.3" />
            <path
              d="M118 92 H182 L220 108 L256 218 L228 228 L200 156 V270 H100 V156 L72 228 L44 218 L80 108 Z"
              fill={fabricFill}
              stroke={strokeMain}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <line x1="120" y1="84" x2="180" y2="84" stroke={secondaryColor} strokeWidth="2" opacity="0.7" />
            <rect x="100" y="256" width="100" height="14" rx="2" fill={secondaryColor} opacity="0.55" />
          </g>
        );

      case 'corduroy_jogger':
        return (
          <g filter={`url(#${shadowId})`}>
            <path
              d="M84 72 H216 L230 278 H174 L150 162 L126 278 H70 Z"
              fill={fabricFill}
              stroke={strokeMain}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <rect x="84" y="68" width="132" height="24" rx="5" fill={secondaryColor} />
            <path d="M142 82 C136 106 130 112 124 114" fill="none" stroke="#F4EFE9" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M158 82 C164 106 170 112 176 114" fill="none" stroke="#F4EFE9" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M84 116 C100 120 106 136 106 150" fill="none" stroke={detailColor} strokeWidth="1.6" opacity="0.65" />
            <path d="M216 116 C200 120 194 136 194 150" fill="none" stroke={detailColor} strokeWidth="1.6" opacity="0.65" />
            <rect x="70" y="264" width="56" height="16" rx="4" fill={secondaryColor} />
            <rect x="174" y="264" width="56" height="16" rx="4" fill={secondaryColor} />
          </g>
        );

      case 'linen_romper':
        return (
          <g filter={`url(#${shadowId})`}>
            <path d="M104 66 H122 L126 124 H104 Z" fill={secondaryColor} stroke={strokeMain} strokeWidth="1" />
            <path d="M196 66 H178 L174 124 H196 Z" fill={secondaryColor} stroke={strokeMain} strokeWidth="1" />
            <path
              d="M100 118 H200 L214 176 C226 210 222 252 204 282 H168 L150 226 L132 282 H96 C78 252 74 210 86 176 Z"
              fill={fabricFill}
              stroke={strokeMain}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="114" cy="126" r="6" fill={detailColor} />
            <circle cx="186" cy="126" r="6" fill={detailColor} />
            <rect x="92" y="168" width="116" height="10" rx="3" fill={secondaryColor} opacity="0.4" />
            <rect x="96" y="270" width="36" height="12" rx="4" fill={secondaryColor} />
            <rect x="168" y="270" width="36" height="12" rx="4" fill={secondaryColor} />
            <path d="M88 188 C100 198 106 212 104 224" fill="none" stroke={detailColor} strokeWidth="1.4" opacity="0.5" />
            <path d="M212 188 C200 198 194 212 196 224" fill="none" stroke={detailColor} strokeWidth="1.4" opacity="0.5" />
          </g>
        );

      case 'denim_overall':
        return (
          <g filter={`url(#${shadowId})`}>
            <path d="M104 62 H122 L126 118 H104 Z" fill={secondaryColor} />
            <path d="M196 62 H178 L174 118 H196 Z" fill={secondaryColor} />
            <path
              d="M98 112 H202 L206 164 L224 284 H168 L150 202 L132 284 H76 L94 164 Z"
              fill={fabricFill}
              stroke={strokeMain}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <rect x="128" y="128" width="44" height="32" rx="3" fill="none" stroke={detailColor} strokeWidth="1.8" strokeDasharray="3 2" />
            <circle cx="114" cy="120" r="6" fill={detailColor} />
            <circle cx="186" cy="120" r="6" fill={detailColor} />
            <line x1="94" y1="168" x2="206" y2="168" stroke={detailColor} strokeWidth="1.8" strokeDasharray="4 2" />
            <rect x="76" y="268" width="56" height="16" rx="2" fill={secondaryColor} opacity="0.65" />
            <rect x="168" y="268" width="56" height="16" rx="2" fill={secondaryColor} opacity="0.65" />
          </g>
        );

      case 'bloomer_pants':
        return (
          <g filter={`url(#${shadowId})`}>
            <path
              d="M84 112 H216 C234 156 232 204 206 236 C190 240 166 236 154 224 L150 204 L146 224 C134 236 110 240 94 236 C68 204 66 156 84 112 Z"
              fill={fabricFill}
              stroke={strokeMain}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <rect x="84" y="106" width="132" height="24" rx="6" fill={secondaryColor} />
            <path d="M94 232 C110 240 134 238 148 224" fill="none" stroke={secondaryColor} strokeWidth="8" strokeLinecap="round" />
            <path d="M206 232 C190 240 166 238 152 224" fill="none" stroke={secondaryColor} strokeWidth="8" strokeLinecap="round" />
            <path d="M150 116 C145 130 142 138 136 144" fill="none" stroke={detailColor} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M150 116 C155 130 158 138 164 144" fill="none" stroke={detailColor} strokeWidth="2.2" strokeLinecap="round" />
          </g>
        );

      case 'gingham_dress':
        return (
          <g filter={`url(#${shadowId})`}>
            <path
              d="M114 78 C130 94 170 94 186 78 L206 142 L252 276 C194 294 106 294 48 276 L94 142 Z"
              fill={fabricFill}
              stroke={strokeMain}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M114 78 C96 86 80 114 96 142 L106 136 Z" fill={secondaryColor} opacity="0.65" />
            <path d="M186 78 C204 86 220 114 204 142 L194 136 Z" fill={secondaryColor} opacity="0.65" />
            <line x1="94" y1="146" x2="206" y2="146" stroke={detailColor} strokeWidth="1.6" strokeDasharray="3 2" opacity="0.6" />
            {[102, 120, 138].map((y) => (
              <circle key={y} cx="150" cy={y} r="3.6" fill={detailColor} />
            ))}
          </g>
        );

      case 'knit_pinafore':
        return (
          <g filter={`url(#${shadowId})`}>
            <path
              d="M108 72 H126 L130 132 H170 L174 72 H192 L206 148 L244 278 C190 292 110 292 56 278 L94 148 Z"
              fill={fabricFill}
              stroke={strokeMain}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <line x1="94" y1="154" x2="206" y2="154" stroke={secondaryColor} strokeWidth="5" />
            <circle cx="118" cy="128" r="5" fill={detailColor} />
            <circle cx="182" cy="128" r="5" fill={detailColor} />
            <rect x="64" y="264" width="172" height="12" rx="4" fill={secondaryColor} opacity="0.45" />
          </g>
        );

      case 'tiered_dress':
        return (
          <g filter={`url(#${shadowId})`}>
            <path
              d="M116 74 C132 88 168 88 184 74 L212 96 L222 146 L196 150 L196 138 L220 198 L256 280 C190 296 110 296 44 280 L80 198 L104 138 L104 150 L78 146 L88 96 Z"
              fill={fabricFill}
              stroke={strokeMain}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <line x1="100" y1="142" x2="200" y2="142" stroke={detailColor} strokeWidth="1.6" strokeDasharray="3 2" opacity="0.65" />
            <path d="M80 202 C126 210 174 210 220 202" fill="none" stroke={detailColor} strokeWidth="1.6" strokeDasharray="3 2" opacity="0.65" />
            <circle cx="150" cy="108" r="3" fill={detailColor} />
            <circle cx="150" cy="126" r="3" fill={detailColor} />
          </g>
        );

      case 'cotton_bonnet':
        return (
          <g filter={`url(#${shadowId})`}>
            <path
              d="M84 198 C68 148 92 84 150 84 C208 84 232 148 216 198 C194 214 106 214 84 198 Z"
              fill={fabricFill}
              stroke={strokeMain}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M86 184 C94 118 122 92 150 92 C178 92 206 118 214 184"
              fill="none"
              stroke={secondaryColor}
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path d="M104 202 C110 236 118 258 104 282" fill="none" stroke={detailColor} strokeWidth="5" strokeLinecap="round" />
            <path d="M196 202 C190 236 182 258 196 282" fill="none" stroke={detailColor} strokeWidth="5" strokeLinecap="round" />
            <circle cx="150" cy="154" r="24" fill={secondaryColor} opacity="0.35" />
          </g>
        );

      case 'knit_beanie':
        return (
          <g filter={`url(#${shadowId})`}>
            <circle cx="150" cy="84" r="22" fill={secondaryColor} stroke={strokeMain} strokeWidth="1.2" />
            <path
              d="M72 214 C72 132 104 96 150 96 C196 96 228 132 228 214 Z"
              fill={fabricFill}
              stroke={strokeMain}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <rect x="64" y="198" width="172" height="46" rx="18" fill={fabricFill} stroke={strokeMain} strokeWidth="1.5" />
            <line x1="68" y1="221" x2="232" y2="221" stroke={secondaryColor} strokeWidth="1.6" opacity="0.5" />
            <rect x="136" y="216" width="28" height="18" rx="3" fill={detailColor} opacity="0.9" />
          </g>
        );

      case 'knee_socks':
      default:
        return (
          <g filter={`url(#${shadowId})`}>
            <path
              d="M96 76 H142 V216 C142 232 132 246 116 254 L88 268 C74 274 62 264 66 250 C70 236 86 228 96 218 Z"
              fill={fabricFill}
              stroke={strokeMain}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <rect x="96" y="76" width="46" height="22" rx="4" fill={secondaryColor} />
            <path
              d="M168 92 H214 V232 C214 248 204 262 188 270 L160 284 C146 290 134 280 138 266 C142 252 158 244 168 234 Z"
              fill={secondaryColor}
              stroke={strokeMain}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <rect x="168" y="92" width="46" height="22" rx="4" fill={detailColor} opacity="0.4" />
          </g>
        );
    }
  };

  return (
    <div
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{ backgroundColor: bgColor }}
    >
      <svg
        viewBox="0 0 300 360"
        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        role="img"
        aria-label={alt}
      >
        <defs>
          <radialGradient id={gradId} cx="50%" cy="38%" r="72%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="65%" stopColor={bgColor} stopOpacity="0.2" />
            <stop offset="100%" stopColor={bgAccent} stopOpacity="0.88" />
          </radialGradient>
          <filter id={shadowId} x="-15%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#2C2A29" floodOpacity="0.1" />
          </filter>
          {renderPattern()}
        </defs>
        <rect width="300" height="360" fill={bgColor} />
        <rect width="300" height="360" fill={`url(#${gradId})`} />
        <ellipse cx="150" cy="316" rx="78" ry="12" fill={detailColor} opacity="0.08" />
        <g transform="translate(0, 8)">{renderGarment()}</g>
      </svg>
    </div>
  );
};
