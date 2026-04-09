// Importing React library to create a functional component
import { useState, useEffect } from "react";

// React Component for the Hero section of the portfolio
import cv from  "../assets/cv.pdf";

// Import Photo from assets
import photo from "../assets/photo-perfil.jpeg";


// Outsourced: easy to maintain, scale, and pass off as props in the future
const PROFILE = {
    name: "Natanael Pérez",
    role: "Full Stack Developer",
    location: "Santo Domingo, Dominican Republic",
    available: true,
    bio: "Web developer with 5+ years of experience building scalable products. I specialize in modern architectures, thoughtful user experiences, and code that other developers enjoy reading.",
    github: "github.com/naten365",
    email: "natanaelperezmeran551@gmail.com",
    stats: [
        { label: "Projects", value: "3+" },
        // { label: "Contributions", value: "1.2k" },
        { label: "Years Exp.", value: "5+" },
        // { label: "Clients", value: "18" },
    ],
};

// Import link gmail send mensage: https://
const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent("Asunto")}&body=${encodeURIComponent("Cuerpo")}`;


// ICONS - FontAwesome Free v7.2.0
// Helper to create FontAwesome icons
const createFAIcon = (pathD, viewBox = "0 0 640 640") => {
  return () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={viewBox} fill="currentColor" className="h-4 w-4">
      <path d={pathD} />
    </svg>
  );
};

// React Icon (simplified FA style)
const ReactIcon = createFAIcon(
  "M482.2 241.2C476.8 239.4 471.4 237.7 466 236.1C466.9 232.4 467.7 228.7 468.5 225C480.8 165.4 472.7 117.5 445.4 101.7C419.1 86.6 376.2 102.3 332.8 140.1C328.5 143.8 324.3 147.7 320.3 151.6C317.6 149 314.8 146.4 312 143.9C266.5 103.5 220.9 86.5 193.6 102.4C167.4 117.6 159.6 162.7 170.6 219.1C171.7 224.7 172.9 230.2 174.3 235.8C167.9 237.6 161.6 239.6 155.7 241.7C102.3 260.2 64 289.4 64 319.6C64 350.8 104.8 382.1 160.3 401.1C164.8 402.6 169.3 404.1 173.9 405.4C172.4 411.4 171.1 417.3 169.9 423.4C159.4 478.9 167.6 522.9 193.8 538C220.8 553.6 266.2 537.6 310.4 498.9C313.9 495.8 317.4 492.6 320.9 489.2C325.3 493.5 329.9 497.6 334.5 501.6C377.3 538.4 419.6 553.3 445.7 538.2C472.7 522.6 481.5 475.3 470.1 417.7C469.2 413.3 468.2 408.8 467.1 404.2C470.3 403.3 473.4 402.3 476.5 401.3C534.2 382.2 576 351.3 576 319.6C576 289.3 536.6 259.9 482.2 241.2zM346.9 156.3C384.1 123.9 418.8 111.2 434.6 120.3C451.5 130 458 169.2 447.4 220.7C446.7 224.1 446 227.4 445.1 230.7C422.9 225.7 400.4 222.1 377.8 220.1C364.8 201.5 350.6 183.7 335.2 167C339.1 163.3 342.9 159.8 346.9 156.3zM231.2 371.5C236.3 380.2 241.5 388.9 247 397.4C231.4 395.7 215.9 393.2 200.6 389.9C205 375.5 210.5 360.6 216.9 345.4C221.5 354.2 226.2 362.9 231.2 371.5zM200.9 251.2C215.3 248 230.6 245.4 246.5 243.4C241.2 251.7 236 260.2 231.1 268.8C226.2 277.3 221.4 286 216.9 294.8C210.6 279.9 205.3 265.3 200.9 251.2zM228.3 320.1C234.9 306.3 242.1 292.8 249.7 279.5C257.3 266.2 265.5 253.3 274.1 240.6C289.1 239.5 304.4 238.9 320 238.9C335.6 238.9 351 239.5 365.9 240.6C374.4 253.2 382.5 266.1 390.2 279.3C397.9 292.5 405.1 306 411.9 319.7C405.2 333.5 398 347.1 390.3 360.5C382.7 373.8 374.6 386.7 366.1 399.5C351.2 400.6 335.7 401.1 320 401.1C304.3 401.1 289.1 400.6 274.4 399.7C265.7 387 257.5 374 249.8 360.7C242.1 347.4 235 333.9 228.3 320.1zM408.9 371.3C414 362.5 418.8 353.6 423.5 344.6C429.9 359.1 435.5 373.8 440.4 388.9C424.9 392.4 409.2 395.1 393.4 396.9C398.8 388.5 403.9 379.9 408.9 371.3zM423.3 294.8C418.6 286 413.8 277.2 408.8 268.6C403.9 260.1 398.8 251.7 393.5 243.4C409.6 245.4 425 248.1 439.4 251.4C434.8 266.2 429.4 280.6 423.3 294.8zM320.2 182.3C330.7 193.7 340.6 205.7 349.8 218.1C330 217.2 310.1 217.2 290.3 218.1C300.1 205.2 310.2 193.2 320.2 182.3zM204.2 121C221 111.2 258.3 125.2 297.6 160C300.1 162.2 302.6 164.6 305.2 167C289.7 183.7 275.4 201.5 262.3 220.1C239.7 222.1 217.3 225.6 195.1 230.5C193.8 225.4 192.7 220.2 191.6 215C182.2 166.6 188.4 130.1 204.2 121zM179.7 384.6C175.5 383.4 171.4 382.1 167.3 380.7C146 374 121.8 363.4 104.3 349.5C94.2 342.5 87.4 331.7 85.5 319.6C85.5 301.3 117.1 277.9 162.7 262C168.4 260 174.2 258.2 180 256.5C186.8 278.2 195 299.5 204.5 320.1C194.9 341 186.6 362.6 179.7 384.6zM296.3 482.6C279.8 497.7 260.7 509.7 239.9 517.9C228.8 523.2 216 523.7 204.6 519.2C188.7 510 182.1 474.7 191.1 427.2C192.2 421.6 193.4 416 194.8 410.5C217.2 415.3 239.8 418.6 262.7 420.3C275.9 439 290.4 456.9 305.9 473.7C302.7 476.8 299.5 479.8 296.3 482.6zM320.8 458.3C310.6 447.3 300.4 435.1 290.5 422C300.1 422.4 310 422.6 320 422.6C330.3 422.6 340.4 422.4 350.4 421.9C341.2 434.6 331.3 446.7 320.8 458.3zM451.5 488.3C450.6 500.5 444.6 511.9 435 519.6C419.1 528.8 385.2 516.8 348.6 485.4C344.4 481.8 340.2 477.9 335.9 473.9C351.2 457 365.3 439.1 378.1 420.3C401 418.4 423.8 414.9 446.3 409.8C447.3 413.9 448.2 418 449 422C453.9 443.6 454.7 466.1 451.5 488.3zM469.7 380.8C466.9 381.7 464.1 382.6 461.2 383.4C454.2 361.6 445.6 340.3 435.7 319.6C445.3 299.2 453.4 278.2 460.2 256.7C465.4 258.2 470.4 259.8 475.2 261.4C521.8 277.4 554.5 301.2 554.5 319.4C554.5 339 519.6 364.3 469.7 380.8zM320 365.8C345.3 365.8 365.8 345.3 365.8 320C365.8 294.7 345.3 274.2 320 274.2C294.7 274.2 274.2 294.7 274.2 320C274.2 345.3 294.7 365.8 320 365.8z",
  "0 0 640 640"
);

// TypeScript Icon (from FontAwesome)
const TypeScriptIcon = createFAIcon(
  "M112.8 96L527.2 96C536.5 96 544 103.5 544 112.8L544 527.2C544 536.5 536.5 544 527.2 544L112.8 544C103.5 544 96 536.5 96 527.2L96 112.8C96 103.5 103.5 96 112.8 96zM345 334.3L345 297.6L185.6 297.6L185.6 334.3L242.5 334.3L242.5 497.9L287.8 497.9L287.8 334.3L345 334.3zM363.1 493.6C370.4 497.3 379 500.1 389 502C399 503.9 409.5 504.8 420.5 504.8C431.3 504.8 441.5 503.8 451.2 501.7C460.9 499.6 469.4 496.3 476.7 491.6C484 486.9 489.8 480.7 494.1 473.2C498.4 465.7 500.5 456.2 500.5 445C500.5 436.9 499.3 429.8 496.8 423.7C494.3 417.6 490.9 412.2 486.3 407.4C481.7 402.6 476.2 398.4 469.8 394.6C463.4 390.8 456.1 387.3 448.1 383.9C442.2 381.5 436.9 379.1 432.2 376.8C427.5 374.5 423.5 372.2 420.3 369.8C417.1 367.4 414.5 364.9 412.7 362.3C410.9 359.7 410 356.6 410 353.3C410 350.2 410.8 347.5 412.4 345C414 342.5 416.2 340.4 419.1 338.6C422 336.8 425.6 335.5 429.8 334.5C434 333.5 438.7 333 443.9 333C447.6 333 451.6 333.3 455.8 333.8C460 334.3 464.2 335.2 468.4 336.4C472.6 337.6 476.7 339 480.7 340.8C484.7 342.6 488.4 344.6 491.7 346.9L491.7 305.1C484.9 302.5 477.4 300.6 469.3 299.3C461.2 298 451.9 297.4 441.4 297.4C430.7 297.4 420.6 298.5 411 300.8C401.4 303.1 393 306.6 385.8 311.5C378.6 316.4 372.8 322.5 368.6 330C364.4 337.5 362.3 346.5 362.3 356.9C362.3 370.2 366.2 381.6 373.9 391C381.6 400.4 393.4 408.4 409.1 414.9C415.3 417.4 421 419.9 426.4 422.3C431.8 424.7 436.4 427.2 440.2 429.8C444 432.4 447.2 435.2 449.4 438.3C451.6 441.4 452.8 444.9 452.8 448.8C452.8 451.7 452.1 454.4 450.7 456.8C449.3 459.2 447.2 461.4 444.3 463.2C441.4 465 437.9 466.4 433.6 467.5C429.3 468.6 424.3 469 418.6 469C408.9 469 399.2 467.3 389.7 463.9C380.2 460.5 371.3 455.4 363.1 448.6L363.1 493.3z",
  "0 0 640 640"
);

// Node.js Icon (from FontAwesome)
const NodejsIcon = createFAIcon(
  "M320.5 572C313.8 572 307 570.2 301.1 566.8L239.4 530.3C230.2 525.1 234.7 523.3 237.7 522.3C250 518 252.5 517.1 265.6 509.6C267 508.8 268.8 509.1 270.2 510L317.6 538.1C319.3 539.1 321.7 539.1 323.3 538.1L508 431.5C509.7 430.5 510.8 428.5 510.8 426.5L510.8 213.3C510.8 211.2 509.7 209.3 507.9 208.2L323.3 101.7C321.6 100.7 319.3 100.7 317.6 101.7L133.1 208.3C131.3 209.3 130.2 211.3 130.2 213.4L130.2 426.5C130.2 428.5 131.3 430.5 133.1 431.4L183.7 460.6C211.2 474.3 228 458.2 228 441.9L228 231.5C228 228.5 230.4 226.2 233.4 226.2L256.8 226.2C259.7 226.2 262.2 228.5 262.2 231.5L262.2 442C262.2 478.6 242.2 499.6 207.5 499.6C196.8 499.6 188.4 499.6 165 488L116.6 460.1C104.6 453.2 97.2 440.3 97.2 426.4L97.2 213.3C97.2 199.5 104.6 186.5 116.6 179.6L301.1 73C312.8 66.4 328.3 66.4 339.9 73L524.6 179.7C536.6 186.6 544 199.5 544 213.4L544 426.5C544 440.3 536.6 453.2 524.6 460.2L339.9 566.8C334 570.2 327.3 572 320.5 572zM469.6 361.9C469.6 322 442.6 311.4 385.9 303.9C328.5 296.3 322.7 292.4 322.7 279C322.7 267.9 327.6 253.1 370.1 253.1C408 253.1 422 261.3 427.8 286.9C428.3 289.3 430.5 291.1 433 291.1L457 291.1C458.5 291.1 459.9 290.5 460.9 289.4C461.9 288.3 462.4 286.8 462.3 285.3C458.6 241.2 429.3 220.7 370.1 220.7C317.4 220.7 286 242.9 286 280.2C286 320.6 317.3 331.8 367.8 336.8C428.3 342.7 433 351.6 433 363.5C433 384.1 416.4 392.9 377.5 392.9C328.6 392.9 317.9 380.6 314.3 356.3C313.9 353.7 311.7 351.8 309 351.8L285.1 351.8C282.1 351.8 279.8 354.2 279.8 357.1C279.8 388.2 296.7 425.3 377.6 425.3C436 425.2 469.6 402.1 469.6 361.9z",
  "0 0 640 640"
);

// PostgreSQL Icon (from FontAwesome)
const PostgresqlIcon = createFAIcon(
  "M283.8 235.3C287.7 235.8 296.9 238 296.1 243.8C295.3 249.7 286.9 252.9 281.9 252.2C277.2 251.5 268.7 246.1 269.6 240.1L269.9 238C274.1 238 278.2 234.5 283.8 235.3zM451.9 231.9C462.7 234.5 450.8 245.4 445.1 246.2C440.8 246.8 433 244 432.3 238.8C431.3 231.4 448 230.9 452 231.9zM429.9 91.1C465.6 90.8 511.2 100.5 544.2 142.8C551.4 152 554.2 166.8 553.9 183.7C553.1 233.3 527.9 313.1 483.2 381.1C487.7 384 500.8 388.5 534.3 381.6C539.9 380.4 547 379.4 551.9 383.2C570.1 397.1 532.3 418.3 523.5 422.4C510.3 428.6 488.7 431.9 472.3 431.1C470.2 430.9 468 430.9 466 430.5C460.9 429.4 458.6 429.5 457.7 429.8C456.6 430.1 456.3 432.7 456.1 433.6C453.3 458.5 448.4 498.3 445.4 515.6C442.6 531.9 437.7 544.9 428.2 554.8C418.7 564.7 405.4 570.5 387.6 574.3C365.3 579.1 349.7 574.2 338.9 565.2C328.6 556.5 323.7 544.8 320.9 537.8C319.1 533.3 317.9 526.3 316.9 518C314.6 498.2 313.6 467.6 313.9 434.7C289.3 456.8 258.9 451.9 245.7 448.6C235.2 446 212.7 432.5 228.2 419.9C240.1 410.2 258.5 414.4 270.4 404.9C272.8 403 281.8 394.3 281.8 391.4C271.8 391.1 262.2 388.5 253.7 383.9C240.2 398.4 227.3 413.4 214.4 428.5C206.1 438.4 197 444.3 187 444.7C177.1 445.1 168.3 440.1 160.9 432.9C153.6 425.8 146.8 415.7 140.5 403.9C121.5 368.4 107.3 317.8 98.2 277.5C92.2 250.8 88.6 228.4 88.1 218.5C85.9 174.2 96.1 144.4 114.1 125.3C132 106.3 156.5 99.3 180.2 97.9C215.8 95.9 251.2 106.4 266.8 111.7L271.8 113.5C287.7 102.7 307.9 96.1 333.5 96.5C346.7 96.7 359 98.7 370.2 100.7C388.8 93.6 410 91.2 429.6 91zM333.9 111.6C309.2 111.2 291 118.1 277.3 128.4C276.5 129 275.5 129.4 274.5 129.6C260.1 141.4 250.6 157.6 244.2 174.4C237 193.5 234.2 212.9 233.1 225.9C240.7 221.6 251 217.2 261.8 214.7C272.3 212.3 284.2 211.5 294.5 215.5C305.4 219.7 313.5 228.8 316.7 243.6C324.2 278.3 323.4 301.8 319.4 319.5C314.6 340.5 302.6 359 297.5 379.9C301 379 304.6 379.3 307.3 380L314.5 382.9C322.2 387.3 327.3 395.9 328.5 404.6C330.5 410.6 328.6 418.9 328.5 425.2C335.2 441.5 335.7 461.3 335.2 478.5C334.5 503.5 334.2 518.7 338.4 530.2C341.3 538.1 343.1 546.6 348.8 553C351.4 556 354.9 558.5 359.7 559.8C378.2 564.9 403.7 555.1 416.3 541.6C424 533.4 428.6 522.3 429.7 507.7C430.8 494.1 433.9 480.1 436 466.6L438.9 457.8C440.6 443 442.3 428.2 443.9 413.4C443.5 404.3 444.8 397.3 447.8 391.9C450.9 386.2 455.4 383 459.6 381.1C461.4 380.3 463.5 379.9 465.2 379.1C463.6 376.7 461.6 374.5 459.9 372.3C451.7 361.9 446.6 350 440.2 338.5C431.7 323.3 416.4 296.3 410.1 271C406 254.6 405.2 236.5 416.1 224C425.9 212.8 443 208.5 468 211C464.6 201 456.6 183.5 443.2 166.3C425.2 143.3 397.5 120.4 357.5 113.2C350.2 112.3 342.3 111.7 333.9 111.5zM301.7 393.6C293.7 394.3 286.2 411.8 280 416.7C273.8 421.6 265.5 424.3 250 427.4C245.5 428.3 242.3 429.3 240.3 430.2C262.6 446 298.6 433.4 312.9 413.4C314.6 411 315 407.4 313.4 403.2C311.7 398.7 307 393.1 301.5 393.6zM181.6 113.2C160 114.4 139.6 120.7 125.2 136C110.8 151.2 101 176.6 103.1 218.5C103.5 227 106.9 248.5 112.9 275.1C121.8 314.9 136.6 365.4 153.5 397.3C159.5 408.4 170.9 430.3 186.3 429.6C190.7 429.4 196.4 426.8 203.3 418.6C215.9 403.8 228.5 389.1 241.8 374.9C223.9 359.5 213.3 334.6 217 307.7C220.4 283.4 217.5 259.5 218.2 235.2C218.6 223.3 220.5 196.5 230.8 169.4C236.7 153.9 245.3 138.1 258.2 125.2C241.8 119.8 211.1 111.7 181.6 113.3zM469.1 392.9C465.3 394 462.4 395.1 460.4 398.7C459.1 401.1 457.9 405.4 458.2 412.9C463 416.8 472.3 416.2 478 416.1C491.9 415.9 507.9 413 517.3 408.6C525.2 404.9 532 400.3 536.3 396.4C498.1 404.1 480.9 398.5 473.1 391.6C471.8 392 470.2 392.5 469.2 392.8zM289.3 228.9C273.9 223 253.9 230.7 240.4 238.3C236.8 240.3 233.9 242.3 232.5 243.5C232.9 252.3 235.3 279.6 231.1 309.8C226 346.4 252.8 376.4 283.6 376.5C288.7 355.7 300.6 337.3 305.4 316.4C308.9 301.1 309.9 279.8 302.7 246.7C300.4 236.2 295.3 231.3 289.3 229zM434.1 106.2C418.9 106 405.3 107.9 394.9 110C420.9 121.8 440.5 139.7 454.5 157.6C471.9 179.8 480.8 201.7 483.5 212.6C484.2 215.3 484.8 218.3 484 221C484.6 239.9 480 252.3 479.4 270.2C479 283.1 482.3 298.3 483.1 314.9C483.9 330.6 482.1 347.4 471.9 364.4C472.7 365.4 473.5 366.5 474.3 367.5C501.1 325.3 520.3 278.9 530.6 239C536.1 217.6 539 198.3 539.3 182.9C539.5 167.7 537.3 157.5 533.5 152.5C505.2 116.4 466.7 106.7 434.2 106.3zM469.7 225.7C444.4 222.5 432.4 227.2 426.9 233.4C420.9 240.2 420.1 251.9 424 267.5C429.7 290.1 444.1 316.1 452.7 331.5C456.3 337.9 459.1 344.6 462.7 350.9C468.2 339.2 469.3 327.4 468.7 315.4C468 300.4 464.5 285.1 465 269.6L465.4 262.2C466.6 247.9 469.5 237.6 469.6 225.7z",
  "0 0 640 640"
);

// Python Icon (from FontAwesome)
const PythonIcon = createFAIcon(
  "M535.8 264.5C528.1 233.6 513.5 210.3 482.4 210.3L442.3 210.3L442.3 257.7C442.3 294.5 411.1 325.5 375.5 325.5L268.7 325.5C239.5 325.5 215.3 350.5 215.3 379.8L215.3 481.6C215.3 510.6 240.5 527.6 268.7 535.9C302.5 545.8 335 547.6 375.5 535.9C402.4 528.1 428.9 512.4 428.9 481.6L428.9 440.9L322.2 440.9L322.2 427.3L482.4 427.3C513.5 427.3 525 405.6 535.8 373.1C547 339.6 546.5 307.4 535.8 264.5zM382.2 508.7C374.6 509.2 367.3 505.5 363.3 499C359.4 492.4 359.4 484.3 363.3 477.7C367.3 471.2 374.6 467.5 382.2 468C389.8 467.5 397.1 471.2 401.1 477.7C405 484.3 405 492.4 401.1 499C397.1 505.5 389.8 509.2 382.2 508.7zM263.8 312.1L370.6 312.1C400.3 312.1 424 287.6 424 257.8L424 155.9C424 126.9 399.6 105.2 370.6 100.3C334.8 94.4 295.9 94.7 263.8 100.4C218.6 108.4 210.4 125.1 210.4 156L210.4 196.7L317.3 196.7L317.3 210.3L170.3 210.3C139.2 210.3 112 229 103.5 264.5C93.7 305.2 93.3 330.6 103.5 373.1C111.1 404.7 129.2 427.3 160.3 427.3L197 427.3L197 378.5C197 343.2 227.5 312.1 263.8 312.1zM257.2 128.7C268.5 128.7 277.6 137.8 277.6 149.1C277.6 160.4 268.5 169.5 257.2 169.5C245.9 169.5 236.8 160.4 236.8 149.1C236.8 137.8 245.9 128.7 257.2 128.7z",
  "0 0 640 640"
);

// Technologies used in the projects
const TECH_STACK = [
    // [ name, dot color, bg badge, text badge, href ]
    { name: "React", dot: "#61dafb", bg: "#e0f7fd", text: "#0e7490", icon: ReactIcon, href: "https://react.dev" },
    { name: "TypeScript", dot: "#3178c6", bg: "#dbeafe", text: "#1d4ed8", icon: TypeScriptIcon, href: "https://www.typescriptlang.org" },
    { name: "Node.js", dot: "#68a063", bg: "#dcfce7", text: "#15803d", icon: NodejsIcon, href: "https://nodejs.org" },
    { name: "PostgreSQL", dot: "#336791", bg: "#ede9fe", text: "#6d28d9", icon: PostgresqlIcon, href: "https://www.postgresql.org" },
    { name: "Python", dot: "#3572a5", bg: "#e0f2fe", text: "#0369a1", icon: PythonIcon, href: "https://www.python.org" },
];


// Social media links with icons
const SOCIAL_LINKS = [
    {
        label: "GitHub",
        href: "https://github.com/naten365",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
        ),
    },
    {
        label: "LinkedIn",
        href: "https://linkedin.com/in/natanael-perez-meran-b8613b326/",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
        ),
    },
];


// Technology Badge
function TechBadge({ name, dot, bg, text, icon, href }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
            style={{ backgroundColor: bg, color: text }}
            aria-label={`${name} official website`}
        >
            <span className="h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: dot }} />
            {icon && icon()}
            {name}
        </a>
    );
}

// STAT card 
function StatCard({ value, label }) {
    return (
        <div className="flex flex-col items-center gap-0.5 rounded-xl border border-gray-200 bg-white px-5 py-3 shadow-[0_2px_6px_rgba(0,0,0,0.04),0_8px_20px_rgba(0,0,0,0.06)]">
            <span className="text-xl font-bold tracking-tight text-gray-900">{value}</span>
            <span className="text-xs text-gray-500">{label}</span>
        </div>
    );
}

// ─── HERO ────────────────────────────────────────────────────────────────────
function Hero() {

    // Control visibility state for entrance fade-in animation
    const [visible, setVisible] = useState(false);

    // Trigger fade-in animation on component mount
    useEffect(() => {
        const t = setTimeout(() => setVisible(true), 80);
        return () => clearTimeout(t);
    }, []);

    return (
        <section className="relative overflow-hidden bg-white px-6 pb-20 pt-16 md:px-12 lg:px-20" aria-label="Hero — Main introduction and profile">
            {/* GitHub-style dot grid background pattern (decorative) */}    
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.35]" style={{ backgroundImage: "radial-gradient(circle, #d1d5db 1px, transparent 1px)", backgroundSize: "24px 24px",}}/>

            {/* Fade gradient overlay at bottom */}
            <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"/>

            {/* Main content container with fade-in animation */}
            <div className={`relative mx-auto max-w-5xl transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4" }`} >
                {/* Two-column layout: Avatar on left, content on right (responsive) */}
                <div className="flex flex-col items-center gap-10 md:flex-row md:items-start md:gap-14">

                    {/* Left column: Profile avatar and social links */}
                    <div className="flex flex-col items-center gap-4 md:items-start">

                        {/* Profile avatar with decorative ring */}
                        <div className="relative">
                            {/* Outer decorative glowing ring */}
                            <div className="absolute -inset-1 rounded-full bg-green-400 opacity-50" />
                            <div className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-white shadow-md">
                                
                                {/* Profile photo */}
                                <img src={photo} alt="Natanael Pérez" className="h-full w-full object-cover" />
                                
                                {/* 
                                    Fallback initials badge if image fails to load
                                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-gray-700 to-gray-900 text-3xl font-bold text-white">
                                        NP
                                    </div> 
                                */}
                            </div>

                            {/* Availability status badge with pulsing indicator */}
                            {PROFILE.available && (
                                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full border border-green-200 bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700 shadow-sm whitespace-nowrap">
                                    <span className="relative flex h-1.5 w-1.5">
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
                                    </span>
                                    Builder mode
                                </span>
                            )}
                        </div>

                        {/* Social media links */}
                        <div className="flex gap-2">
                            {SOCIAL_LINKS.map(({ label, href, icon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="inline-flex items-center justify-center rounded-md border border-gray-200 bg-white p-2 text-gray-500 shadow-[0_2px_6px_rgba(0,0,0,0.04),0_8px_20px_rgba(0,0,0,0.06)]  transition-all hover:border-gray-300 hover:text-gray-900"
                                >
                                    {icon}
                                </a>
                            ))}
                        </div>

                        {/* Location badge */}
                        <p className="flex items-center gap-1.5 text-xs text-gray-400">
                            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                                <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            {PROFILE.location}
                        </p>
                    </div>

                    {/* Right column: Main profile content and intro */}
                    <div className="flex flex-1 flex-col gap-5 text-center md:text-left">

                        {/* GitHub-style decorative profile label */}
                        <span className="inline-flex w-fit items-center gap-1.5 self-center rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs text-gray-500 md:self-start">
                            <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                            </svg>
                            natanael-pérez / portfolio
                        </span>

                        {/* Name and role display */}
                        <div>
                            <h1 className="text-4xl font-bold tracking-tight text-gray-900 lg:text-5xl">
                                {PROFILE.name}
                            </h1>
                            <p className="mt-1.5 font-mono text-base text-gray-500">
                                <span className="text-green-600">const</span>{" "}
                                <span className="text-blue-600">role</span>{" "}
                                <span className="text-gray-400">=</span>{" "}
                                <span className="text-orange-500">"{PROFILE.role}"</span>
                            </p>
                        </div>

                        {/* Professional bio */}
                        <p className="max-w-xl text-base leading-relaxed text-gray-600">
                            {PROFILE.bio}
                        </p>

                       
                       {/* Technology stack showcase */}
                        <div>
                            <p className="mb-2.5 text-xs font-semibold uppercase tracking-widest text-gray-400">
                                Tech Stack
                            </p>
                            <div className="flex flex-wrap justify-center gap-2 md:justify-start">
                                {TECH_STACK.map((tech) => (
                                    <TechBadge key={tech.name} {...tech} />
                                ))}
                            </div>
                        </div>

                        {/* Call-to-action buttons */}
                        <div className="flex flex-wrap justify-center gap-3 md:justify-start">

                            {/* View projects button */}
                            <a href="#projects" className="inline-flex items-center gap-2 rounded-md bg-gray-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-gray-700 hover:shadow-md active:scale-95">
                                See Projects
                                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </a>

                            {/* Email contact button (opens Gmail compose) */}
                            <a href={gmailURL} target="_blank" className="inline-flex items-center gap-2 rounded-md border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 shadow-[0_2px_6px_rgba(0,0,0,0.04),0_8px_20px_rgba(0,0,0,0.06)]  transition-all hover:border-gray-300 hover:bg-gray-50  active:scale-95">
                                <svg className="h-4 w-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                Contact me
                            </a>        

                            {/* Download resume button */}
                            <a href={cv} download className="inline-flex items-center gap-2 rounded-md border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 shadow-[0_2px_6px_rgba(0,0,0,0.04),0_8px_20px_rgba(0,0,0,0.06)] transition-all hover:border-gray-300 hover:bg-gray-50  active:scale-95">
                                <svg className="h-4 w-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                </svg>
                                Download CV
                            </a>
                        </div>
                    </div>
                </div>

                {/* Statistics showcase */}
                <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {PROFILE.stats.map(({ value, label }) => (
                        <StatCard key={label} value={value} label={label} />
                    ))}
                </div>

                {/* GitHub-style decorative divider */}
                <div className="mt-14 flex items-center gap-4">
                    <div className="h-px flex-1 bg-gray-200" />
                    <span className="font-mono text-xs text-gray-400">
                        &lt;scroll to explore /&gt;
                    </span>
                    <div className="h-px flex-1 bg-gray-200" />
                </div>
            </div>
        </section>
    );
}

export default Hero;